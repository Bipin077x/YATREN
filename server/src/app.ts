import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ApiError, ErrorCode, ApiResponse } from './types/api';

const app = express();

// Security Middlewares
import { globalLimiter, authLimiter, aiLimiter } from './middlewares/rateLimiter';
import { xssMiddleware } from './middlewares/xssMiddleware';

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(globalLimiter); // Protect entire API
app.use('/api/v1/users/login', authLimiter); // Protect auth
app.use('/api/v1/users/register', authLimiter);
app.use('/api/v1/ais', aiLimiter); // Protect AI

// Body Parsers
app.use(express.json({ limit: '1mb' })); // Prevent oversized JSON payloads
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(xssMiddleware); // Strip malicious HTML scripts

// Health Check (Liveness)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

import { prisma } from './utils/db';

// Readiness Check
app.get('/ready', async (req, res) => {
  try {
    // Check DB connectivity
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'READY', timestamp: new Date().toISOString() });
  } catch (error) {
    res.status(503).json({ status: 'NOT_READY', error: 'Database disconnected' });
  }
});

app.get('/api/v1/health', (req, res) => {
  const response: ApiResponse = {
    success: true,
    data: { status: 'UP' },
    message: 'API is running'
  };
  res.status(200).json(response);
});

import authRoutes from './routes/auth.routes';

// Mount API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/host', hostRoutes);
app.use('/api/v1/applications', applicationRoutes);
import userRoutes from './routes/user.routes';
import hostRoutes from './routes/host.routes';
import applicationRoutes from './routes/application.routes';
import destinationRoutes from './routes/destination.routes';
import experienceRoutes from './routes/experience.routes';
import ecostayRoutes from './routes/ecostay.routes';
import listingRoutes from './routes/listing.routes';
import productRoutes from './routes/product.routes';
import marketplaceRoutes from './routes/marketplace.routes';
import cartRoutes from './routes/cart.routes';
import bookingRoutes from './routes/booking.routes';
import orderRoutes from './routes/order.routes';
import paymentRoutes from './routes/payment.routes';
import aiRoutes from './routes/ai.routes';
import notificationRoutes from './routes/notification.routes';
import gisRoutes from './routes/gis.routes';
import searchRoutes from './routes/search.routes';
import environmentRoutes from './routes/environment.routes';
import adminRoutes from './routes/admin.routes';
import analyticsRoutes from './routes/analytics.routes';
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/destinations', destinationRoutes);
app.use('/api/v1/experiences', experienceRoutes);
app.use('/api/v1/ecostays', ecostayRoutes);
app.use('/api/v1/listings', listingRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/marketplaces', marketplaceRoutes);
app.use('/api/v1/carts', cartRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/ais', aiRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/gis', gisRoutes);
app.use('/api/v1/search', searchRoutes);
app.use('/api/v1/environment', environmentRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/analytics', analyticsRoutes);


// 404 Handler
app.use((req, res, next) => {
  next(new ApiError(ErrorCode.NOT_FOUND, 'Endpoint not found', 404));
});

import { ZodError } from 'zod';

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  // Always log the true error internally
  console.error('[SECURITY/ERROR]', err);

  if (err instanceof ZodError) {
    const response: ApiResponse = {
      success: false,
      error: {
        code: ErrorCode.VALIDATION_ERROR,
        message: err.issues.map((e: any) => e.message).join(', ')
      }
    };
    res.status(400).json(response);
    return;
  }

  const statusCode = err instanceof ApiError ? err.status : 500;
  
  // Hardened masking: Never leak internal errors
  const message = err instanceof ApiError 
    ? err.message 
    : 'An unexpected error occurred. Please try again later.';

  const response: ApiResponse = {
    success: false,
    error: {
      code: err instanceof ApiError ? err.code : ErrorCode.INTERNAL_ERROR,
      message
    }
  };

  res.status(statusCode).json(response);
});

export default app;
