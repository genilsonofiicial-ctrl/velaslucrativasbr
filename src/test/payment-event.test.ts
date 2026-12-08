import { describe, expect, it } from "vitest";
import { isSubscriptionPrice, validateSettledTransaction } from "@/lib/payment-event";
import { subscriptionCheckoutOptions } from "@/lib/checkout-options";

const settled = { status: "completed", subscription_id: "test-subscription", billing_period: { starts_at: "2026-12-08T00:00:00Z", ends_at: "2027-01-08T00:00:00Z" } };
describe("settled payment validation", () => {
  it("accepts only settled subscription periods", () => expect(validateSettledTransaction(settled).status).toBe("completed"));
  it.each(["paid", "ready", "pending", "past_due", "canceled"])("does not treat %s as settlement", status => expect(() => validateSettledTransaction({ ...settled, status })).toThrow());
  it("requires the paid period rather than inferring one from authorization", () => expect(() => validateSettledTransaction({ status: "completed", subscription_id: "test-subscription" })).toThrow());
  it("rejects invalid periods", () => expect(() => validateSettledTransaction({ ...settled, billing_period: { starts_at: "2027-01-08T00:00:00Z", ends_at: "2026-12-08T00:00:00Z" } })).toThrow());
  it("does not give subscription access for unknown products", () => { expect(isSubscriptionPrice("studio_velas_monthly")).toBe(true); expect(isSubscriptionPrice("studio_velas_annual")).toBe(true); expect(isSubscriptionPrice("unrelated-product")).toBe(false); });
});
describe("adaptive checkout", () => {
  it("leaves country and payment methods to Paddle", () => {
    const options = subscriptionCheckoutOptions({ priceId: "test-price", userId: "test-user" }, "https://example.com");
    expect(options.settings).not.toHaveProperty("allowedPaymentMethods");
    expect(options).not.toHaveProperty("paymentMethod");
    expect(options).not.toHaveProperty("customer.address.countryCode");
    expect(options.customData.userId).toBe("test-user");
    expect(options.items).toEqual([{ priceId: "test-price", quantity: 1 }]);
    expect(options.settings.successUrl).toBe("https://example.com/assinatura");
  });
});