import { describe, expect, it } from 'vitest';
import { annualComparison, FREE_PRINT_EXPORTS, PRICES, subscriptionActive, settledSubscriptionActive } from '@/lib/billing';
describe('agreed subscription rules', () => {
 it('gives fifteen lifetime print exports', () => expect(FREE_PRINT_EXPORTS).toBe(15));
 it('charges BRL 19.90 monthly', () => expect(PRICES.monthly.cents).toBe(1990));
 it('charges BRL 199 upfront annually', () => expect(PRICES.annual.cents).toBe(19900));
 it('compares the annual charge honestly', () => { const value = annualComparison(); expect(value.monthlyYear).toBe(238.8); expect(value.saving).toBe(39.8); expect(value.percent).toBeCloseTo(16.67, 2); expect(value.monthly).toBeCloseTo(16.58, 2); expect(value.daily).toBeCloseTo(.55, 2); });
 it('retains canceled access only through the paid period', () => { const now = Date.parse('2026-12-06T00:00:00Z'); expect(subscriptionActive('canceled', '2026-12-07T00:00:00Z', now)).toBe(true); expect(subscriptionActive('canceled', '2026-12-06T00:00:00Z', now)).toBe(false); expect(subscriptionActive('canceled', null, now)).toBe(false); });
 it('preserves past-due access during payment retry', () => expect(subscriptionActive('past_due', '2026-12-07T00:00:00Z', Date.parse('2026-12-06T00:00:00Z'))).toBe(true));
 it('does not unlock pending or paused subscriptions', () => { expect(subscriptionActive('pending', null)).toBe(false); expect(subscriptionActive('paused', null)).toBe(false); });
 it('does not unlock an active subscription without a settled payment', () => expect(settledSubscriptionActive('active', '2027-01-01T00:00:00Z', null, Date.parse('2026-12-08T00:00:00Z'))).toBe(false));
 it('does not renew access from an unsettled billing period', () => expect(settledSubscriptionActive('active', '2027-02-01T00:00:00Z', '2027-01-01T00:00:00Z', Date.parse('2027-01-02T00:00:00Z'))).toBe(false));
 it('unlocks a settled period and honors canceled paid access', () => expect(settledSubscriptionActive('canceled', '2027-01-01T00:00:00Z', '2027-01-01T00:00:00Z', Date.parse('2026-12-08T00:00:00Z'))).toBe(true));
});
