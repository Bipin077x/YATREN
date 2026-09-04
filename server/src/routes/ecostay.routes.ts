import { Router } from 'express';
import { EcostayController } from '../controllers/ecostay.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', EcostayController.list);
router.get('/:id', EcostayController.get);
router.post('/', authenticate, EcostayController.create);
router.put('/:id', authenticate, EcostayController.update);
router.delete('/:id', authenticate, EcostayController.delete);

export default router;
