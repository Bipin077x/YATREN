import { Router } from 'express';
import { ExperienceController } from '../controllers/experience.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', ExperienceController.list);
router.get('/:id', ExperienceController.get);
router.post('/', authenticate, ExperienceController.create);
router.put('/:id', authenticate, ExperienceController.update);
router.delete('/:id', authenticate, ExperienceController.delete);

export default router;
