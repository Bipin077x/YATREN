import { Router } from 'express';
import { GISController } from '../controllers/gis.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

// Publicly accessible maps logic (Rate limiting should be applied at API Gateway/Nginx layer)
router.get('/nearby', GISController.getNearby);
router.get('/viewport', GISController.getViewport);

// Secure endpoints for calculations
router.post('/geocoding', authenticate, GISController.geocode);
router.post('/routes', authenticate, GISController.calculateRoute);

export default router;
