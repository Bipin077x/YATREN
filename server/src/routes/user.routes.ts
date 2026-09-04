import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.get('/me/trips', authenticate, UserController.getTrips);
router.get('/me/saved', authenticate, UserController.getSaved);
router.get('/', UserController.list);
router.get('/:id', UserController.get);
router.post('/', authenticate, UserController.create);
router.put('/:id', authenticate, UserController.update);
router.delete('/:id', authenticate, UserController.delete);

export default router;
