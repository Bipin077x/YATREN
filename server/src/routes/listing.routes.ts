import { Router } from 'express';
import { ListingController } from '../controllers/listing.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', ListingController.list);
router.get('/:id', ListingController.get);
router.post('/', authenticate, ListingController.create);
router.put('/:id', authenticate, ListingController.update);
router.delete('/:id', authenticate, ListingController.delete);

export default router;
