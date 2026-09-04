import { Router } from 'express';
import { CartController } from '../controllers/cart.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', CartController.list);
router.get('/:id', CartController.get);
router.post('/', authenticate, CartController.create);
router.put('/:id', authenticate, CartController.update);
router.delete('/:id', authenticate, CartController.delete);

export default router;
