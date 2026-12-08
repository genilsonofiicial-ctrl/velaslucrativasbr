<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Admin rights live only in `public.user_roles` checked via `public.has_role()`; never add a role/admin flag to `profiles` — a user-editable row would allow privilege escalation.
- `profiles.plan` is backend-only: clients can update email and marketing consent but not protected fields; an invoker trigger also rejects direct anon/authenticated plan changes if table-wide grants are restored, while security-definer admin updates remain valid.
- Signed-in-only pages live under `src/routes/_authenticated/` (client-only gate redirecting to `/entrar`); Estúdio and Biblioteca stay public top-level routes so they work without login.
- Session state comes from `useAuth` (`src/hooks/useAuth.tsx`), the single `onAuthStateChange` listener; `ProtectedRoute` only decides what to show — RLS protects the data.
- Storage buckets remain private: public signing allows only active previews and free legacy originals, never premium original aliases; legacy protected originals require authenticated entitlement checks, and pack originals keep their authenticated access checks.
- Layout chrome (header, mobile bottom nav, footer) is mounted once in `src/routes/__root.tsx`; nav items come from `src/components/layout/nav-items.ts`.
- Public service terms live in the top-level `/termos-de-servico` file route linked by the global footer; preserve `/termos` so existing public links remain valid.
- Public privacy and refund policies use top-level `/politica-de-privacidade` and `/politica-de-reembolso` routes; preserve the legacy privacy URL and footer links so existing navigation stays valid.
- Candle math lives in pure `src/lib/candle.ts` (tested in `src/test/candle.test.ts`); UI never re-implements formulas, it rounds only for display via `formatCm`.
- Studio state is one Zustand store (`src/stores/studio.ts`) persisted to localStorage with `skipHydration`, rehydrated once in `__root.tsx` to avoid SSR mismatches; image blobs/object URLs are never persisted.
- Art placement math (`placement`/`drawArt` in `src/lib/art-render.ts`) is shared by the flat preview, cylinder preview, PNG and PDF so exports match the preview exactly.
- Exports are generated in-browser; server authorization precedes delivery, and mobile uses a second explicit save click to preserve user activation.
- Export authorization uses an atomic server-only RPC with owner locking and idempotent IDs; print usage never trusts analytics or local storage.
- Admin dashboards read aggregates through security-definer RPCs (`admin_metrics`, `admin_set_plan`) that check `has_role` first; plan changes never go through a client-writable column.
- Usage events go through `track()` in `src/lib/analytics.ts`, which never throws and stores an anonymous session id in localStorage.
- Agent integrations live in `src/lib/mcp/` with OAuth caller-scoped clients; browser WebMCP tools stay in their owning components and share UI actions so external access follows the same RLS and permissions.
- Favorites reference individual catalog images and are protected by owner-scoped RLS; saved projects retain both pack and image references so reopening restores the original art.
- Library themes derive from active catalog content; use query invalidation and normal stale-query refreshes, not interval polling, to avoid repeatedly signing and downloading previews.
- New pack thumbnails and covers share the browser WebP encoder, capped at 480 px on the longest side and 50 KiB; originals remain unchanged to preserve print quality.

- Verified Paddle events update subscription access atomically; the token-derived environment scopes all paid access, and manual Pro remains independent.
- Subscription access: active/trialing grant; past_due only while settled paid_through is future; paused/canceled never; scheduled changes do not affect access until effective — mirrors the approved Paddle status rules.
- Checkout leaves methods, country and device eligibility to Paddle and accepts only existing subscription catalog IDs; payment method enablement is account configuration, not frontend buttons.
- Art cache keys include identity and entitlement so changing accounts never restores another account's loaded image.
- Export allowance uses a shared client constant and an atomic database function; keep both synchronized without resetting usage.
- Platform-managed environment files contain only public configuration and must remain tracked for deployment; private credentials belong in the secret store, and the example contains names only.
- Paddle webhooks are verified with the official SDK unmarshal on the raw body before parsing; customer events are mirrored only to payment_customers and linked to an account solely via an existing subscription.
- Multi-print sheet holds a session-only list of individually sized prints packed by pure `packSheet` (plus legacy `layoutSheet`) in `src/lib/candle.ts` and `buildSheetPdf` in `src/lib/pdf.ts`; `buildPrintPdf` stays untouched so the single-art PDF is unchanged.
- The "Folha com várias estampas" download requires the same sign-in as other exports but skips `authorizeExport` by business decision; add a limit there if one is ever needed.
