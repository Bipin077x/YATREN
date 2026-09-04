import { Router } from 'express';
import { EnvironmentController } from '../controllers/environment.controller';

const router = Router();

// Public Environment Endpoints
router.get('/weather/current', EnvironmentController.getCurrentWeather);
router.get('/weather/forecast', EnvironmentController.getForecast);
router.get('/alerts', EnvironmentController.getAlerts);

export default router;
