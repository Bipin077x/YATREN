import { Router } from 'express';
import { AiController } from '../controllers/ai.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.post('/plan', authenticate, AiController.generateTripPlan);
router.get('/', AiController.list);
router.get('/:id', AiController.get);
router.post('/', authenticate, AiController.create);
router.put('/:id', authenticate, AiController.update);
router.delete('/:id', authenticate, AiController.delete);

export default router;
