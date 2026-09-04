import { Router } from 'express';
import { DestinationController } from '../controllers/destination.controller';
import { authenticate, authorize } from '../middlewares/authMiddleware';

const router = Router();

// Publicly accessible reads
router.get('/', DestinationController.listDestinations);
router.get('/:slug', DestinationController.getDestinationBySlug);

// CMS Controlled Administrative Writes
router.post('/', authenticate, authorize(['ADMIN']), DestinationController.createDraft);
router.put('/:id', authenticate, authorize(['ADMIN']), DestinationController.updateDestination);
router.post('/:id/publish', authenticate, authorize(['ADMIN']), DestinationController.publishDestination);

// Admin Image Management
router.post('/:id/image/search', authenticate, authorize(['ADMIN']), DestinationController.searchImage);
router.put('/:id/image', authenticate, authorize(['ADMIN']), DestinationController.updateImage);

export default router;
