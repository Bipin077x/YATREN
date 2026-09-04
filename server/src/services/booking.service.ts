import { prisma } from '../utils/db';
import { BookingStatus, Prisma } from '@prisma/client';
import { ApiError, ErrorCode } from '../types/api';
import { AvailabilityService } from './availability.service';
import crypto from 'crypto';

export class BookingService {
  /**
   * Creates a temporary HOLD for a resource (Rule #27, #28, #79).
   * Ensures idempotency and uses database transactions.
   */
  static async createHold(
    travelerId: string,
    resourceType: 'EXPERIENCE' | 'ECOSTAY',
    resourceId: string,
    startDate: Date,
    endDate: Date,
    guests: number,
    amount: number,
    idempotencyKey: string
  ) {
    // 1. Idempotency Check (Rule #79)
    const existingBooking = await prisma.booking.findUnique({
      where: { idempotency_key: idempotencyKey }
    });

    if (existingBooking) {
      return existingBooking; // Return the result of the previous identical request safely
    }

    // 2. Transactional Concurrency Control (Rule #26, #83)
    // We wrap this in a Prisma Transaction to ensure atomicity.
    return await prisma.$transaction(async (tx) => {
      // Re-verify availability strictly inside the transaction
      let hasCapacity = false;
      if (resourceType === 'EXPERIENCE') {
        hasCapacity = await AvailabilityService.checkExperienceAvailability(resourceId, startDate, guests);
      }

      if (!hasCapacity) {
        throw new ApiError(ErrorCode.VALIDATION_ERROR, 'The requested resource does not have sufficient capacity for these dates.', 409);
      }

      // Create the HELD booking, expiring in 15 minutes (Rule #28)
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 15);

      const hold = await tx.booking.create({
        data: {
          traveler_id: travelerId,
          resource_type: resourceType,
          resource_id: resourceId,
          start_date: startDate,
          end_date: endDate,
          guests,
          amount: new Prisma.Decimal(amount),
          status: BookingStatus.HELD,
          idempotency_key: idempotencyKey,
          expires_at: expiresAt
        }
      });

      return hold;
    });
  }

  /**
   * Confirms a HELD booking upon successful payment receipt (Rule #31, #34).
   */
  static async confirmBooking(bookingId: string) {
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });

    if (!booking) throw new ApiError(ErrorCode.NOT_FOUND, 'Booking not found', 404);

    // State Machine Validation (Rule #35)
    if (booking.status !== BookingStatus.HELD) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, `Cannot confirm booking in state: ${booking.status}`, 400);
    }

    if (booking.expires_at && booking.expires_at < new Date()) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Booking hold has expired', 400);
    }

    return await prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: BookingStatus.CONFIRMED,
        expires_at: null // Clear expiration since it's now permanent
      }
    });
  }

  /**
   * Cancels a booking and frees capacity (Rule #54, #85).
   */
  static async cancelBooking(bookingId: string, travelerId: string) {
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });

    if (!booking) throw new ApiError(ErrorCode.NOT_FOUND, 'Booking not found', 404);

    // Access Control (Rule #68)
    if (booking.traveler_id !== travelerId) {
      throw new ApiError(ErrorCode.FORBIDDEN, 'Not authorized to cancel this booking', 403);
    }

    if (booking.status === BookingStatus.CANCELLED || booking.status === BookingStatus.COMPLETED) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, `Booking is already ${booking.status}`, 400);
    }

    return await prisma.booking.update({
      where: { id: bookingId },
      data: { status: BookingStatus.CANCELLED }
    });
  }
}
