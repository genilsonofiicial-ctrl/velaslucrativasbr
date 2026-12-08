import { webcrypto } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { verifyPaymentSignature } from "@/lib/payments.server";

// Non-production fixture, not a service credential.
const fixture = "payment-signature-unit-test-fixture";
const body = JSON.stringify({ event_id: "unit-test-event" });
async function signature(timestamp = Math.floor(Date.now() / 1000), payload = body) {
  const key = await webcrypto.subtle.importKey("raw", new TextEncoder().encode(fixture), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = await webcrypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${timestamp}:${payload}`));
  return `ts=${timestamp};h1=${Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, "0")).join("")}`;
}
describe("Paddle webhook signature", () => {
  beforeEach(() => { vi.stubGlobal("crypto", webcrypto); vi.stubEnv("PAYMENTS_SANDBOX_WEBHOOK_SECRET", fixture); });
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
  it("accepts a valid signed body", async () => expect(await verifyPaymentSignature(body, await signature(), "sandbox")).toBe(true));
  it("rejects missing signatures", async () => expect(await verifyPaymentSignature(body, null, "sandbox")).toBe(false));
  it("rejects tampered bodies", async () => expect(await verifyPaymentSignature(`${body} `, await signature(), "sandbox")).toBe(false));
  it("rejects stale signatures", async () => expect(await verifyPaymentSignature(body, await signature(Math.floor(Date.now() / 1000) - 600), "sandbox")).toBe(false));
});