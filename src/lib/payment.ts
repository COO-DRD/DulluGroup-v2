/**
 * Client-side mock payment orchestration for M-Pesa and Stripe
 * Handles the async flows mimicking the required API behaviour. 
 * Real implementation would hit proxy endpoints that securely trigger STK push or Stripe sessions.
 */

interface PaymentResult {
  ok: boolean;
  error?: string;
  url?: string;
  reference?: string;
}

export async function processMpesaPayment(params: { productId: string, phone: string, amount: number }): Promise<PaymentResult> {
  // Simulate network delay for STK push process
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Basic validation bypass for dev
  if (params.phone.includes('000')) {
    return { ok: false, error: 'Payment declined by user or timed out.' };
  }

  // Simulate success
  return { ok: true, reference: `MPESA-${Math.random().toString(36).substring(7).toUpperCase()}` };
}

export async function processStripePayment(params: { productIds: string[], amount: number }): Promise<PaymentResult> {
  // Simulate network delay to acquire checkout session
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Real implementation returns the Stripe checkout URL. 
  // Here we just redirect immediately to our mock success endpoint.
  const ids = params.productIds.join(',');
  return { 
    ok: true, 
    url: `/success?products=${encodeURIComponent(ids)}&method=stripe` 
  };
}
