/** Paddle decides eligible payment methods; do not constrain them here. */
export function subscriptionCheckoutOptions(details: { priceId: string; userId: string; email?: string | undefined }, origin: string) {
  return {
    items: [{ priceId: details.priceId, quantity: 1 }],
    ...(details.email ? { customer: { email: details.email } } : {}),
    customData: { userId: details.userId },
    settings: { displayMode: "overlay", locale: "pt", allowLogout: false, successUrl: `${origin}/assinatura` },
  };
}