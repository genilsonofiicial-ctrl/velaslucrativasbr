import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { billingEnvironment } from "@/lib/billing";
import { publicTemplatePaths } from "@/lib/template-file-access";

const input = z.object({ paths: z.array(z.string().min(1).max(300)).min(1).max(400) });

/**
 * Signed URLs for public-facing template files (covers and thumbnails of active packs,
 * plus free legacy originals). Premium original aliases are never public previews.
 */
export const getTemplateFileUrls = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => input.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const paths = Array.from(new Set(data.paths));
    const [tpl, imgs] = await Promise.all([
      supabaseAdmin.from("templates").select("image_path, thumb_path, cover_path, is_active, is_premium"),
      supabaseAdmin
        .from("template_images")
        .select("thumb_path, templates!inner(is_active)")
        .eq("is_active", true)
        .eq("templates.is_active", true)
        .in("thumb_path", paths),
    ]);
    if (tpl.error || imgs.error) throw new Error("Não foi possível carregar as imagens.");
    const allowed = publicTemplatePaths(tpl.data ?? [], (imgs.data ?? []).map(r => r.thumb_path), paths);
    if (allowed.length === 0) return {} as Record<string, string>;
    const { data: signed, error } = await supabaseAdmin.storage
      .from("templates")
      .createSignedUrls(allowed, 10 * 60);
    if (error) throw new Error("Não foi possível carregar as imagens.");
    const out: Record<string, string> = {};
    for (const s of signed ?? []) if (s.path && s.signedUrl) out[s.path] = s.signedUrl;
    return out;
  });

/** Legacy originals: authenticated entitlement checked before signing. */
export const getTemplateOriginalUrls = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => input.parse(d))
  .handler(async ({ data, context }) => {
    const [templates, access, role] = await Promise.all([
      context.supabase.from("templates").select("image_path, is_active, is_premium").in("image_path", data.paths),
      context.supabase.rpc("has_paid_access", { _user_id: context.userId, _env: billingEnvironment() }),
      context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" }),
    ]);
    if (templates.error || access.error || role.error) throw new Error("Não foi possível consultar seu acesso.");
    const admin = role.data === true;
    if (!admin && (templates.data ?? []).some(t => t.is_premium) && access.data !== true) throw new Error("PREMIUM_LOCKED");
    const paths = [...new Set((templates.data ?? []).filter(t => admin || t.is_active).map(t => t.image_path).filter((p): p is string => Boolean(p)))];
    if (!paths.length) return {} as Record<string, string>;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: signed, error } = await supabaseAdmin.storage.from("templates").createSignedUrls(paths, 10 * 60);
    if (error) throw new Error("Não foi possível carregar as imagens.");
    const out: Record<string, string> = {};
    for (const s of signed ?? []) if (s.path && s.signedUrl) out[s.path] = s.signedUrl;
    return out;
  });
