// @vitest-environment node
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Isolated SQL fixtures only: no real accounts, provider events or financial data.
const user = "10000000-0000-4000-8000-000000000001";
const other = "10000000-0000-4000-8000-000000000002";
const admin = "10000000-0000-4000-8000-000000000003";
const db = new PGlite();

async function caller(id: string, role = "authenticated") {
  await db.query("select set_config('request.user', $1, false), set_config('request.role', $2, false)", [id, role]);
}
async function access(id = user, env = "sandbox") {
  const r = await db.query<{ access: boolean }>("select public.has_paid_access($1::uuid,$2) as access", [id, env]);
  return r.rows[0]?.access;
}
async function event(id: string, type: string, data: Record<string, unknown>, at = "2026-12-08T00:00:00Z") {
  await db.query("select public.apply_payment_event($1,'sandbox',$2,$3::timestamptz,$4::jsonb)", [id, type, at, JSON.stringify(data)]);
}
function subscription(id: string, status = "active", end = "2099-01-01T00:00:00Z") {
  return { id, status, customer_id: "isolated-customer", app_product_id: "studio_velas_access", app_price_id: "studio_velas_monthly", custom_data: { userId: user }, current_billing_period: { starts_at: "2026-01-01T00:00:00Z", ends_at: end }, scheduled_change: null };
}
function transaction(id: string, sub: string, end = "2099-01-01T00:00:00Z", status = "completed") {
  return { id, subscription_id: sub, status, custom_data: { userId: user }, billing_period: { starts_at: "2026-01-01T00:00:00Z", ends_at: end }, currency_code: "BRL", details: { totals: { total: "1990" } } };
}
beforeAll(async () => {
  await db.exec(`
    CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
    CREATE SCHEMA auth;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$ SELECT NULLIF(current_setting('request.user',true),'')::uuid $$;
    CREATE FUNCTION auth.role() RETURNS text LANGUAGE sql AS $$ SELECT current_setting('request.role',true) $$;
    CREATE TYPE public.app_role AS ENUM ('admin','user');
    CREATE TABLE public.profiles(id uuid PRIMARY KEY, plan text DEFAULT 'free',email text,marketing_consent boolean,marketing_consent_at timestamptz,created_at timestamptz DEFAULT now());
    GRANT SELECT ON public.profiles TO authenticated;
    CREATE TABLE public.user_roles(user_id uuid, role public.app_role);
    CREATE TABLE public.templates(id uuid PRIMARY KEY, is_premium boolean);
    CREATE TABLE public.print_exports(id uuid PRIMARY KEY,user_id uuid,format text,environment text,charged_free boolean,created_at timestamptz);
    CREATE TABLE public.payment_events(event_id text PRIMARY KEY,environment text,event_type text,occurred_at timestamptz);
    CREATE TABLE public.payment_history(id text PRIMARY KEY,user_id uuid,subscription_id text,status text,amount_minor bigint,currency text,environment text,occurred_at timestamptz);
    CREATE TABLE public.subscriptions(user_id uuid,paddle_subscription_id text UNIQUE,paddle_customer_id text,product_id text,price_id text,status text,current_period_start timestamptz,current_period_end timestamptz,cancel_at_period_end boolean,environment text,last_event_at timestamptz,updated_at timestamptz DEFAULT now());
    INSERT INTO public.profiles(id) VALUES ('${user}'),('${other}'),('${admin}');
    INSERT INTO public.user_roles VALUES ('${user}','user'),('${other}','user'),('${admin}','admin');
  `);
  for (const file of ["0010_restrict_role_lookup_and_fifteen_exports.sql", "0011_require_settled_subscription_period.sql", "0012_protect_profile_plan_updates.sql"]) {
    await db.exec(await readFile(new URL(`../../drizzle/migrations/${file}`, import.meta.url), "utf8"));
  }
}, 30000);
afterAll(async () => { await db.close(); });

describe("actual database authorization functions", () => {
  it("denies client plan upgrades while preserving consent updates", async () => {
    await db.exec("SET ROLE authenticated");
    try {
      await expect(db.query("UPDATE profiles SET plan='pro' WHERE id=$1::uuid", [user])).rejects.toThrow();
      await db.query("UPDATE profiles SET marketing_consent=true WHERE id=$1::uuid", [user]);
    } finally { await db.exec("RESET ROLE"); }
    const r = await db.query<{ plan: string; marketing_consent: boolean }>("SELECT plan,marketing_consent FROM profiles WHERE id=$1::uuid", [user]);
    expect(r.rows[0]).toEqual({ plan: "free", marketing_consent: true });
  });
  it("blocks direct upgrades even if broad update privileges are accidentally restored", async () => {
    await db.exec("GRANT UPDATE ON profiles TO authenticated; SET ROLE authenticated");
    try { await expect(db.query("UPDATE profiles SET plan='pro' WHERE id=$1::uuid", [user])).rejects.toThrow("plan changes require backend authorization"); }
    finally { await db.exec("RESET ROLE; REVOKE UPDATE ON profiles FROM authenticated"); }
  });
  it("hides another user's admin role while allowing own roles", async () => {
    await caller(user);
    const r = await db.query<{ foreign_admin: boolean; own: boolean }>("select has_role($1::uuid,'admin') as foreign_admin,has_role($2::uuid,'user') as own", [admin, user]);
    expect(r.rows[0]).toEqual({ foreign_admin: false, own: true });
  });
  it("preserves administrator role checks without recursive policies", async () => {
    await caller(admin);
    const r = await db.query<{ value: boolean }>("select has_role($1::uuid,'user') as value", [user]);
    expect(r.rows[0]?.value).toBe(true);
  });
  it("allows exactly fifteen free exports and makes repeated IDs idempotent", async () => {
    await caller(other, "service_role");
    const ids = Array.from({ length: 16 }, (_, i) => `20000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`);
    for (const id of ids.slice(0, 15)) {
      const r = await db.query<{ result: { ok: boolean } }>("select authorize_print_export($1::uuid,$2::uuid,'pdf','sandbox') as result", [other, id]);
      expect(r.rows[0]?.result.ok).toBe(true);
    }
    const blocked = await db.query<{ result: { ok: boolean; remaining: number } }>("select authorize_print_export($1::uuid,$2::uuid,'png','sandbox') as result", [other, ids[15]]);
    expect(blocked.rows[0]?.result).toMatchObject({ ok: false, remaining: 0 });
    await db.query("select authorize_print_export($1::uuid,$2::uuid,'pdf','sandbox')", [other, ids[0]]);
    const count = await db.query<{ count: number }>("select count(*)::integer as count from print_exports where user_id=$1::uuid", [other]);
    expect(count.rows[0]?.count).toBe(15);
  });
  it("does not grant access from subscription creation or authorization alone", async () => {
    await caller(user, "service_role");
    await event("isolated-created", "subscription.created", subscription("isolated-sub"));
    expect(await access()).toBe(false);
  });
  it("grants only settled payments and rejects duplicates or older downgrade events", async () => {
    await event("isolated-completed", "transaction.completed", transaction("isolated-txn", "isolated-sub"));
    expect(await access()).toBe(true);
    await event("isolated-completed", "transaction.completed", transaction("isolated-txn", "isolated-sub"));
    await event("isolated-old", "subscription.updated", subscription("isolated-sub", "paused"), "2026-01-01T00:00:00Z");
    const r = await db.query<{ count: number }>("select count(*)::integer as count from payment_history where id='isolated-txn'");
    expect(r.rows[0]?.count).toBe(1);
    expect(await access()).toBe(true);
    expect(await access(user, "live")).toBe(false);
  });
  it("preserves the paid period after cancellation", async () => {
    await event("isolated-canceled", "subscription.canceled", subscription("isolated-sub", "canceled"), "2026-12-09T00:00:00Z");
    expect(await access()).toBe(true);
  });
  it("does not renew an expired settled period from a new subscription period", async () => {
    await event("expired-created", "subscription.created", subscription("expired-sub"));
    await event("expired-paid", "transaction.completed", transaction("expired-txn", "expired-sub", "2026-02-01T00:00:00Z"));
    await db.exec("UPDATE subscriptions SET status='paused' WHERE paddle_subscription_id='isolated-sub'");
    expect(await access()).toBe(false);
    await event("renewal-updated", "subscription.updated", subscription("expired-sub"), "2026-12-10T00:00:00Z");
    expect(await access()).toBe(false);
    await event("renewal-completed", "transaction.completed", transaction("renewal-txn", "expired-sub"), "2026-12-11T00:00:00Z");
    expect(await access()).toBe(true);
  });
  it("handles completed transaction arriving before subscription creation", async () => {
    await event("early-completed", "transaction.completed", transaction("early-txn", "early-sub"));
    await event("early-created", "subscription.created", subscription("early-sub"));
    const r = await db.query<{ paid: string | null }>("select paid_through::text as paid from subscriptions where paddle_subscription_id='early-sub'");
    expect(r.rows[0]?.paid).toContain("2099-01-01");
  });
  it("keeps manual Pro independent of payments and isolates callers", async () => {
    await db.exec(`UPDATE profiles SET plan='pro' WHERE id='${other}'`);
    await caller(user);
    expect(await access(other)).toBe(false);
    await caller(other);
    expect(await access(other)).toBe(true);
  });
});