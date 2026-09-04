import { Router } from 'express';
import { OrderController } from '../controllers/order.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', OrderController.list);
router.get('/:id', OrderController.get);
router.post('/', authenticate, OrderController.create);
router.put('/:id', authenticate, OrderController.update);
router.delete('/:id', authenticate, OrderController.delete);

export default router;
