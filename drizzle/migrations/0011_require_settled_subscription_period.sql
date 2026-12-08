ALTER TABLE public.payment_history ADD COLUMN billing_period_start timestamptz, ADD COLUMN billing_period_end timestamptz;
ALTER TABLE public.subscriptions ADD COLUMN paid_through timestamptz;

CREATE OR REPLACE FUNCTION public.has_paid_access(_user_id uuid, _env text DEFAULT 'live') RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT (auth.uid()=_user_id OR auth.role()='service_role') AND (
 EXISTS(SELECT 1 FROM public.profiles WHERE id=_user_id AND plan='pro') OR
 EXISTS(SELECT 1 FROM public.subscriptions WHERE user_id=_user_id AND environment=_env AND product_id='studio_velas_access' AND status IN ('active','trialing','past_due','canceled') AND paid_through>now()
 AND (current_period_end>now() OR (current_period_end IS NULL AND status IN ('active','trialing','past_due'))))
 )
$$;
REVOKE EXECUTE ON FUNCTION public.has_paid_access(uuid,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.has_paid_access(uuid,text) TO authenticated,service_role;

CREATE OR REPLACE FUNCTION public.apply_payment_event(_event_id text,_env text,_type text,_occurred timestamptz,_data jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE uid uuid; sub_id text; period_start timestamptz; period_end timestamptz; settled_end timestamptz;
BEGIN
 IF _env NOT IN ('sandbox','live') THEN RAISE EXCEPTION 'invalid environment'; END IF;
 INSERT INTO public.payment_events(event_id,environment,event_type,occurred_at) VALUES(_event_id,_env,_type,_occurred) ON CONFLICT DO NOTHING;
 IF NOT FOUND THEN RETURN; END IF;
 IF _type LIKE 'subscription.%' THEN
  sub_id:=_data->>'id';
  SELECT user_id INTO uid FROM public.subscriptions WHERE paddle_subscription_id=sub_id AND environment=_env;
  IF uid IS NULL THEN uid:=NULLIF(_data->'custom_data'->>'userId','')::uuid; END IF;
  IF uid IS NULL OR NOT EXISTS(SELECT 1 FROM public.profiles WHERE id=uid) THEN RAISE EXCEPTION 'unattributed subscription'; END IF;
  SELECT max(billing_period_end) INTO settled_end FROM public.payment_history WHERE subscription_id=sub_id AND environment=_env AND user_id=uid AND status='completed';
  INSERT INTO public.subscriptions(user_id,paddle_subscription_id,paddle_customer_id,product_id,price_id,status,current_period_start,current_period_end,cancel_at_period_end,environment,last_event_at,paid_through)
  VALUES(uid,sub_id,_data->>'customer_id',_data->>'app_product_id',_data->>'app_price_id',_data->>'status',NULLIF(_data->'current_billing_period'->>'starts_at','')::timestamptz,NULLIF(_data->'current_billing_period'->>'ends_at','')::timestamptz,COALESCE(_data->'scheduled_change'->>'action'='cancel',false),_env,_occurred,settled_end)
  ON CONFLICT(paddle_subscription_id) DO UPDATE SET status=EXCLUDED.status,current_period_start=COALESCE(EXCLUDED.current_period_start,subscriptions.current_period_start),current_period_end=COALESCE(EXCLUDED.current_period_end,subscriptions.current_period_end),cancel_at_period_end=EXCLUDED.cancel_at_period_end,price_id=EXCLUDED.price_id,last_event_at=EXCLUDED.last_event_at,paid_through=greatest(subscriptions.paid_through,EXCLUDED.paid_through),updated_at=now()
  WHERE subscriptions.environment=_env AND subscriptions.user_id=uid AND subscriptions.last_event_at<=_occurred;
 ELSIF _type LIKE 'transaction.%' THEN
  sub_id:=_data->>'subscription_id';
  SELECT user_id INTO uid FROM public.subscriptions WHERE paddle_subscription_id=sub_id AND environment=_env;
  IF uid IS NULL THEN uid:=NULLIF(_data->'custom_data'->>'userId','')::uuid; END IF;
  IF uid IS NULL THEN RAISE EXCEPTION 'unattributed payment'; END IF;
  period_start:=NULLIF(_data->'billing_period'->>'starts_at','')::timestamptz;
  period_end:=NULLIF(_data->'billing_period'->>'ends_at','')::timestamptz;
  IF _type='transaction.completed' AND (_data->>'status'<>'completed' OR sub_id IS NULL OR period_start IS NULL OR period_end IS NULL OR period_end<=period_start) THEN RAISE EXCEPTION 'invalid settled period'; END IF;
  INSERT INTO public.payment_history(id,user_id,subscription_id,status,amount_minor,currency,environment,occurred_at,billing_period_start,billing_period_end)
  VALUES(_data->>'id',uid,sub_id,CASE WHEN _type='transaction.payment_failed' THEN 'payment_failed' ELSE _data->>'status' END,NULLIF(_data->'details'->'totals'->>'total','')::bigint,_data->>'currency_code',_env,_occurred,period_start,period_end)
  ON CONFLICT(id) DO UPDATE SET status=EXCLUDED.status,amount_minor=EXCLUDED.amount_minor,currency=EXCLUDED.currency,occurred_at=EXCLUDED.occurred_at,billing_period_start=EXCLUDED.billing_period_start,billing_period_end=EXCLUDED.billing_period_end
  WHERE payment_history.environment=_env AND payment_history.user_id=uid AND payment_history.subscription_id=EXCLUDED.subscription_id AND payment_history.occurred_at<=_occurred AND (payment_history.status<>'completed' OR EXCLUDED.status='completed');
  IF _type='transaction.completed' THEN
   SELECT max(billing_period_end) INTO settled_end FROM public.payment_history WHERE subscription_id=sub_id AND environment=_env AND user_id=uid AND status='completed';
   UPDATE public.subscriptions SET paid_through=greatest(paid_through,settled_end),updated_at=now() WHERE paddle_subscription_id=sub_id AND environment=_env AND user_id=uid;
  END IF;
 END IF;
END $$;
REVOKE EXECUTE ON FUNCTION public.apply_payment_event(text,text,text,timestamptz,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.apply_payment_event(text,text,text,timestamptz,jsonb) TO service_role;