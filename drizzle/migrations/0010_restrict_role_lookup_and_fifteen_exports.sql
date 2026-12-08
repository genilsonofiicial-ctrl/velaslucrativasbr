CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
 SELECT (auth.role() = 'service_role' OR auth.uid() = _user_id OR EXISTS (
   SELECT 1 FROM public.user_roles caller WHERE caller.user_id = auth.uid() AND caller.role = 'admin'
 )) AND EXISTS (SELECT 1 FROM public.user_roles target WHERE target.user_id = _user_id AND target.role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.authorize_print_export(_user_id uuid, _export_id uuid, _format text, _env text, _template_id uuid DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE paid boolean; used integer; existing public.print_exports%ROWTYPE;
BEGIN
 IF _env NOT IN ('sandbox','live') OR _format NOT IN ('pdf','png') THEN RAISE EXCEPTION 'invalid export'; END IF;
 PERFORM 1 FROM public.profiles WHERE id=_user_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'unknown user'; END IF;
 paid:=public.has_paid_access(_user_id,_env);
 SELECT * INTO existing FROM public.print_exports WHERE id=_export_id;
 SELECT count(*) INTO used FROM public.print_exports WHERE user_id=_user_id AND charged_free;
 IF existing.id IS NOT NULL THEN
   IF existing.user_id<>_user_id OR existing.format<>_format OR existing.environment<>_env THEN RAISE EXCEPTION 'invalid duplicate'; END IF;
   RETURN jsonb_build_object('ok',true,'remaining',greatest(0,15-used),'paid',paid);
 END IF;
 IF _template_id IS NOT NULL AND EXISTS(SELECT 1 FROM public.templates WHERE id=_template_id AND is_premium) AND NOT paid THEN
   RETURN jsonb_build_object('ok',false,'reason','premium');
 END IF;
 IF NOT paid AND used>=15 THEN RETURN jsonb_build_object('ok',false,'reason','limit','remaining',0); END IF;
 INSERT INTO public.print_exports VALUES(_export_id,_user_id,_format,_env,NOT paid,now());
 RETURN jsonb_build_object('ok',true,'remaining',greatest(0,15-used-CASE WHEN paid THEN 0 ELSE 1 END),'paid',paid);
END $$;
REVOKE EXECUTE ON FUNCTION public.authorize_print_export(uuid,uuid,text,text,uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.authorize_print_export(uuid,uuid,text,text,uuid) TO service_role;