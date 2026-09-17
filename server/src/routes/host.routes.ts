import { Router } from 'express';
import { getHostDashboardMetrics, getHostBookings } from '../controllers/host.controller';
import { authenticate } from '../middlewares/authMiddleware';
import { requireRole } from '../middlewares/rbacMiddleware';

const router = Router();

// All host routes require authentication and HOST role
router.use(authenticate);
router.use(requireRole(['HOST', 'ADMIN']));

router.get('/metrics', getHostDashboardMetrics);
router.get('/bookings', getHostBookings);

export default router;
