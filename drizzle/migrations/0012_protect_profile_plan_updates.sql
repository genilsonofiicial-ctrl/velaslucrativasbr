REVOKE UPDATE ON public.profiles FROM anon, authenticated;
REVOKE UPDATE (id, plan, created_at) ON public.profiles FROM anon, authenticated;
GRANT UPDATE (email, marketing_consent, marketing_consent_at) ON public.profiles TO authenticated;
CREATE OR REPLACE FUNCTION public.protect_profile_plan() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF NEW.plan IS DISTINCT FROM OLD.plan AND current_user IN ('anon','authenticated') THEN RAISE EXCEPTION 'plan changes require backend authorization' USING ERRCODE='42501'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER protect_profile_plan_update BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.protect_profile_plan();