import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.post('/intent', authenticate, PaymentController.createIntent);
router.post('/webhook', PaymentController.webhook);

router.get('/', authenticate, PaymentController.list);
router.get('/:id', authenticate, PaymentController.get);

export default router;
