import { Request, Response, NextFunction } from 'express';
import { PaymentService } from '../services/payment/PaymentService';
import { ApiError, ErrorCode } from '../types/api';
import crypto from 'crypto';

export class PaymentController {
  /**
   * Create a Payment Intent (Server computes the final amount)
   */
  static async createIntent(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const { targetType, targetId } = req.body;
      const idempotencyKey = req.headers['idempotency-key'] as string;

      if (!targetType || !targetId) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'targetType and targetId are required', 400);
      }

      if (!idempotencyKey) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'idempotency-key header is required', 400);
      }

      if (targetType !== 'ORDER' && targetType !== 'BOOKING') {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'targetType must be ORDER or BOOKING', 400);
      }

      const intent = await PaymentService.createIntent(user.id, targetType, targetId, idempotencyKey);

      res.status(201).json({ success: true, data: intent, message: 'Payment Intent created' });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Webhook handler for payment gateway notifications
   */
  static async webhook(req: Request, res: Response, next: NextFunction) {
    try {
      const { event, provider_reference, amount, currency } = req.body;

      if (!event || !provider_reference) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Invalid webhook payload', 400);
      }

      // Verify webhook signature (Stripe/Razorpay style HMAC-SHA256)
      const signature = req.headers['x-signature'] as string;
      if (!signature) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'Missing webhook signature', 403);
      }

      const secret = process.env.PAYMENT_WEBHOOK_SECRET;
      if (!secret) {
        throw new ApiError(ErrorCode.INTERNAL_ERROR, 'Payment webhook secret is not configured', 500);
      }

      const payloadString = JSON.stringify(req.body);
      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payloadString)
        .digest('hex');

      // Prevent timing attacks
      if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
        throw new ApiError(ErrorCode.FORBIDDEN, 'Invalid webhook signature', 403);
      }

      if (event === 'payment.success') {
        await PaymentService.processPaymentSuccess(provider_reference, amount, currency);
      } else if (event === 'payment.failed') {
        await PaymentService.processPaymentFailure(provider_reference);
      }

      res.status(200).json({ success: true, message: 'Webhook processed successfully' });
    } catch (err) {
      next(err);
    }
  }

  // Admin/System endpoints
  static async get(req: Request, res: Response, next: NextFunction) {
    res.status(405).json({ success: false, message: 'Method not implemented' });
  }

  static async list(req: Request, res: Response, next: NextFunction) {
    res.status(405).json({ success: false, message: 'Method not implemented' });
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    res.status(405).json({ success: false, message: 'Method not implemented' });
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    res.status(405).json({ success: false, message: 'Method not implemented' });
  }
}
