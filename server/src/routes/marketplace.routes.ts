import { Router } from 'express';
import { MarketplaceController } from '../controllers/marketplace.controller';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

// Secure Cart Endpoints
router.get('/cart', authenticate, MarketplaceController.getCart);
router.post('/cart/items', authenticate, MarketplaceController.addItem);
router.delete('/cart/items/:itemId', authenticate, MarketplaceController.removeItem);

// Secure Checkout Endpoint
router.post('/checkout', authenticate, MarketplaceController.checkout);

export default router;
