import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';

const router = Router();

// Public/Client Event Ingestion Endpoint
router.post('/events', AnalyticsController.track);

export default router;
