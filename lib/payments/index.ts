import { createMockPaymentSession } from './mock';

export async function createPaymentSession(orderId: string): Promise<{ redirectUrl: string }> {
  const mode = process.env.PAYMENT_MODE || 'mock';

  if (mode === 'mock') {
    return createMockPaymentSession(orderId);
  }

  // Add a real provider here (PayTabs, for example). It will also need the order total and customer details.
  throw new Error(`Unsupported payment mode: ${mode}`);
}
