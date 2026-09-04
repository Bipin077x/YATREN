import crypto from 'crypto';

export interface PaymentIntentOptions {
  amount: number;
  currency: string;
  receipt: string; // The internal Payment ID or Order ID
}

export interface PaymentIntentResult {
  provider_reference: string; // e.g., Razorpay Order ID
  amount: number;
  currency: string;
  client_secret?: string; // Tokens required by frontend SDK
}

export interface RefundOptions {
  payment_reference: string;
  amount: number;
  reason?: string;
}

export interface RefundResult {
  provider_refund_id: string;
  status: 'PENDING' | 'PROCESSED' | 'FAILED';
}

/**
 * Abstract Interface for Payment Providers
 */
export interface IPaymentProvider {
  createIntent(options: PaymentIntentOptions): Promise<PaymentIntentResult>;
  verifyWebhookSignature(payload: any, signature: string, secret: string): boolean;
  processRefund(options: RefundOptions): Promise<RefundResult>;
}

/**
 * Mock Provider Adapter (Simulating Razorpay/Stripe for MVP)
 */
export class MockPaymentProvider implements IPaymentProvider {
  async createIntent(options: PaymentIntentOptions): Promise<PaymentIntentResult> {
    // Simulate API call to provider
    return {
      provider_reference: `mock_order_${crypto.randomBytes(8).toString('hex')}`,
      amount: options.amount,
      currency: options.currency,
      client_secret: `mock_secret_${crypto.randomBytes(16).toString('hex')}`
    };
  }

  verifyWebhookSignature(payload: any, signature: string, secret: string): boolean {
    // In production (Razorpay):
    // const expectedSignature = crypto.createHmac('sha256', secret).update(JSON.stringify(payload)).digest('hex');
    // return expectedSignature === signature;
    return true; // Mock verification
  }

  async processRefund(options: RefundOptions): Promise<RefundResult> {
    // Simulate API call to refund
    return {
      provider_refund_id: `mock_refund_${crypto.randomBytes(8).toString('hex')}`,
      status: 'PROCESSED'
    };
  }
}

// Export a singleton instance of the chosen provider
export const PaymentProvider = new MockPaymentProvider();
