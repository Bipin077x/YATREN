import { Router } from 'express';
import { submitPropertyApplication, submitExperienceApplication, submitArtisanApplication } from '../controllers/application.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

// All application routes require authentication (but not specific roles, anyone can apply)
router.use(authenticate);

router.post('/property', submitPropertyApplication);
router.post('/experience', submitExperienceApplication);
router.post('/artisan', submitArtisanApplication);

export default router;
