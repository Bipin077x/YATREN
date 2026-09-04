import { Request, Response, NextFunction } from 'express';
import { ApiResponse, ApiError, ErrorCode } from '../types/api';
import { BookingService } from '../services/booking.service';
import { AvailabilityService } from '../services/availability.service';
import { z } from 'zod';

const BookingHoldSchema = z.object({
  resource_type: z.enum(['EXPERIENCE', 'ECOSTAY']),
  resource_id: z.string().uuid(),
  start_date: z.coerce.date(),
  end_date: z.coerce.date(),
  guests: z.number().int().min(1),
  amount: z.number().min(0),
});

export class BookingController {
  
  /**
   * Endpoint: Check Availability
   * GET /api/v1/bookings/availability?resourceId=uuid&startDate=iso&guests=num
   */
  static async checkAvailability(req: Request, res: Response, next: NextFunction) {
    try {
      const { resourceId, startDate, guests } = req.query;

      if (!resourceId || !startDate || !guests) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Missing required availability parameters', 400);
      }

      const available = await AvailabilityService.checkExperienceAvailability(
        String(resourceId),
        new Date(String(startDate)),
        Number(guests)
      );

      res.status(200).json({
        success: true,
        data: { available },
        message: 'Availability checked successfully'
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Endpoint: Create a Booking Hold
   * POST /api/v1/bookings
   */
  static async createHold(req: Request, res: Response, next: NextFunction) {
    try {
      const idempotencyKey = req.headers['idempotency-key'] as string;
      if (!idempotencyKey) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Idempotency-Key header is required', 400);
      }

      const parsed = BookingHoldSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Invalid booking request parameters', 400);
      }

      const user = (req as any).user;
      const { resource_type, resource_id, start_date, end_date, guests, amount } = parsed.data;

      // Ensure dates are not in the past
      if (start_date < new Date()) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Cannot book dates in the past', 400);
      }

      const hold = await BookingService.createHold(
        user.id,
        resource_type,
        resource_id,
        start_date,
        end_date,
        guests,
        amount,
        idempotencyKey
      );

      res.status(201).json({
        success: true,
        data: hold,
        message: 'Booking hold created successfully. Please complete payment.'
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Endpoint: Cancel a Booking
   * POST /api/v1/bookings/:id/cancel
   */
  static async cancelBooking(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const user = (req as any).user;

      const cancelled = await BookingService.cancelBooking(id, user.id);

      res.status(200).json({
        success: true,
        data: cancelled,
        message: 'Booking cancelled successfully'
      });
    } catch (err) {
      next(err);
    }
  }
}
