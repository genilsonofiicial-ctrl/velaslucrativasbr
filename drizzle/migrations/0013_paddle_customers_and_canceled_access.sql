CREATE TABLE public.payment_customers (
  paddle_customer_id text NOT NULL,
  environment text NOT NULL,
  email text,
  user_id uuid,
  last_event_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (paddle_customer_id, environment)
);
GRANT SELECT ON public.payment_customers TO authenticated;
GRANT ALL ON public.payment_customers TO service_role;
ALTER TABLE public.payment_customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read payment customers" ON public.payment_customers FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE OR REPLACE FUNCTION public.apply_customer_event(_event_id text,_env text,_type text,_occurred timestamptz,_data jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE cid text := _data->>'id'; uid uuid;
BEGIN
 IF _env NOT IN ('sandbox','live') OR cid IS NULL THEN RAISE EXCEPTION 'invalid customer event'; END IF;
 INSERT INTO public.payment_events(event_id,environment,event_type,occurred_at) VALUES(_event_id,_env,_type,_occurred) ON CONFLICT DO NOTHING;
 IF NOT FOUND THEN RETURN; END IF;
 SELECT user_id INTO uid FROM public.subscriptions WHERE paddle_customer_id=cid AND environment=_env ORDER BY created_at DESC LIMIT 1;
 INSERT INTO public.payment_customers(paddle_customer_id,environment,email,user_id,last_event_at)
 VALUES(cid,_env,_data->>'email',uid,_occurred)
 ON CONFLICT(paddle_customer_id,environment) DO UPDATE SET email=EXCLUDED.email,user_id=COALESCE(EXCLUDED.user_id,payment_customers.user_id),last_event_at=EXCLUDED.last_event_at,updated_at=now()
 WHERE payment_customers.last_event_at<=_occurred;
END $$;
REVOKE EXECUTE ON FUNCTION public.apply_customer_event(text,text,text,timestamptz,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.apply_customer_event(text,text,text,timestamptz,jsonb) TO service_role;

CREATE OR REPLACE FUNCTION public.has_paid_access(_user_id uuid, _env text DEFAULT 'live') RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT (auth.uid()=_user_id OR auth.role()='service_role') AND (
 EXISTS(SELECT 1 FROM public.profiles WHERE id=_user_id AND plan='pro') OR
 EXISTS(SELECT 1 FROM public.subscriptions WHERE user_id=_user_id AND environment=_env AND product_id='studio_velas_access' AND status IN ('active','trialing','past_due') AND paid_through>now()
 AND (current_period_end>now() OR current_period_end IS NULL OR status='past_due'))
 )
$$;