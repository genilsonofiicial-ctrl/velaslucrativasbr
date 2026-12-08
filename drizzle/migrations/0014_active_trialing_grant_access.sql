CREATE OR REPLACE FUNCTION public.has_paid_access(_user_id uuid, _env text DEFAULT 'live') RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT (auth.uid()=_user_id OR auth.role()='service_role') AND (
 EXISTS(SELECT 1 FROM public.profiles WHERE id=_user_id AND plan='pro') OR
 EXISTS(SELECT 1 FROM public.subscriptions WHERE user_id=_user_id AND environment=_env AND product_id='studio_velas_access'
  AND (status IN ('active','trialing') OR (status='past_due' AND paid_through>now())))
 )
$$;