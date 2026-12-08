import { z } from "zod";

const period = z.object({ starts_at: z.string().datetime({ offset: true }), ends_at: z.string().datetime({ offset: true }) });
export function validateSettledTransaction(data: unknown) {
  const parsed = z.object({
    status: z.literal("completed"),
    subscription_id: z.string().min(1),
    billing_period: period,
  }).parse(data);
  if (Date.parse(parsed.billing_period.ends_at) <= Date.parse(parsed.billing_period.starts_at)) throw new Error("Invalid settled period");
  return parsed;
}

export function isSubscriptionPrice(id: unknown): id is "studio_velas_monthly" | "studio_velas_annual" {
  return id === "studio_velas_monthly" || id === "studio_velas_annual";
}