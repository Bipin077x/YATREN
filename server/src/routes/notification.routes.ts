import { Router } from 'express';
import { NotificationController } from '../controllers/notification.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticate);

// In-App Notifications
router.get('/', NotificationController.list);
router.patch('/:id/read', NotificationController.updateReadStatus);
router.post('/read-all', NotificationController.markAllRead);

// Preferences & Devices
router.get('/preferences', NotificationController.getPreferences);
router.post('/devices', NotificationController.registerDevice);

export default router;
