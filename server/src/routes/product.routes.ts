import { Router } from 'express';
import { ProductController } from '../controllers/product.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', ProductController.list);
router.get('/:id', ProductController.get);
router.post('/', authenticate, ProductController.create);
router.put('/:id', authenticate, ProductController.update);
router.delete('/:id', authenticate, ProductController.delete);

export default router;
