import crypto from 'crypto';

/** Sends the customer to the demo payment page. No money is taken. */
export async function createMockPaymentSession(orderId: string) {
  const confirmationToken = crypto.randomBytes(16).toString('hex');
  return { redirectUrl: `/mock-payment?order=${orderId}&token=${confirmationToken}` };
}
