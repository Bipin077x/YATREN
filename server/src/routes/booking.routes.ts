import { Router } from 'express';
import { BookingController } from '../controllers/booking.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

// Publicly accessible availability query
router.get('/availability', BookingController.checkAvailability);

// Secure booking actions
router.post('/', authenticate, BookingController.createHold);
router.post('/:id/cancel', authenticate, BookingController.cancelBooking);

export default router;
