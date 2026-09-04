import { Router } from 'express';
import { SearchController } from '../controllers/search.controller';

const router = Router();

// Public search endpoints
router.get('/', SearchController.search);
router.get('/suggestions', SearchController.suggestions);

export default router;
