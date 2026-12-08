export type PaymentEnv = 'sandbox' | 'live';
export async function paymentFetch(env: PaymentEnv, path: string, init?: RequestInit) {
  const connection = process.env[env === 'sandbox' ? 'PADDLE_SANDBOX_API_KEY' : 'PADDLE_LIVE_API_KEY'];
  const key = process.env['LOVABLE_API_KEY'];
  if (!connection || !key) throw new Error('Pagamentos não configurados.');
  const response = await fetch(`https://connector-gateway.lovable.dev/paddle${path}`, { ...init, headers: { 'Content-Type': 'application/json', 'X-Connection-Api-Key': connection, 'Lovable-API-Key': key, ...init?.headers } });
  if (!response.ok) throw new Error(`Pagamento indisponível (${response.status}).`);
  return response.json();
}
export async function verifyPaymentSignature(body: string, signature: string | null, env: PaymentEnv) {
  const secret = process.env[env === 'sandbox' ? 'PAYMENTS_SANDBOX_WEBHOOK_SECRET' : 'PAYMENTS_LIVE_WEBHOOK_SECRET'];
  const apiKey = process.env[env === 'sandbox' ? 'PADDLE_SANDBOX_API_KEY' : 'PADDLE_LIVE_API_KEY'];
  if (!secret || !signature || !body || !apiKey) return false;
  try {
    const { Paddle } = await import('@paddle/paddle-node-sdk');
    await new Paddle(apiKey).webhooks.unmarshal(body, secret, signature);
    return true;
  } catch { return false; }
}
