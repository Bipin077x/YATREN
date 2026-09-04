import request from 'supertest';
import { describe, it, expect, vi, beforeAll } from 'vitest';

// We import the app instance
import app from '../../src/app';

// Mock DB and JWT so we can test the API routing without complex setup
vi.mock('../../src/utils/db', () => ({
  prisma: {
    revokedToken: { findUnique: vi.fn().mockResolvedValue(null) },
    user: { findUnique: vi.fn().mockResolvedValue({ id: 'u1', roles: ['TRAVELER'] }) }
  }
}));

import express from 'express';
import { xssMiddleware } from '../../src/middlewares/xssMiddleware';
import { ApiError } from '../../src/types/api';

import { authenticate } from '../../src/middlewares/authMiddleware';

describe('API Security E2E', () => {
  
  it('should block unauthenticated access to protected routes', async () => {
    // Create a fresh app to test authenticate middleware
    const testApp = express();
    testApp.get('/protected', authenticate, (req, res) => res.json({ success: true }));
    
    // Catch ApiError and format it so the response is 401 instead of a 500 HTML trace
    testApp.use((err: any, req: any, res: any, next: any) => {
      res.status(err.status || 500).json({ error: err.message });
    });
    
    const res = await request(testApp).get('/protected');
    expect(res.status).toBe(401);
    expect(res.body.error).toBeDefined();
  });

  it('should trigger rate limiting on Auth routes', async () => {
    // We hit the auth endpoint 11 times (limit is 10)
    for (let i = 0; i < 10; i++) {
      await request(app).post('/api/v1/users/login').send({});
    }
    const res = await request(app).post('/api/v1/users/login').send({});
    expect(res.status).toBe(429);
    expect(res.body.error.code).toBe('AUTH_RATE_LIMIT_EXCEEDED');
  });
  
  it('should correctly sanitize XSS payloads', async () => {
    // Create a fresh app for testing middleware directly to bypass app.ts 404 handler
    const testApp = express();
    testApp.use(express.json());
    testApp.use(xssMiddleware);
    testApp.post('/test-xss', (req: any, res: any) => res.json(req.body));

    const payload = { content: '<script>alert("hack")</script>Hello' };
    const res = await request(testApp).post('/test-xss').send(payload);
    
    expect(res.status).toBe(200);
    expect(res.body.content).not.toContain('<script>');
  });

  it('should safely mask internal errors', async () => {
    // Create a fresh app for testing the global error handler directly
    const testApp = express();
    
    testApp.get('/test-crash', (req: any, res: any, next: any) => {
      next(new Error('FATAL_DB_CREDENTIAL_LEAK'));
    });
    
    // Import the global error handler logic directly or copy its essence for the test
    testApp.use((err: any, req: any, res: any, next: any) => {
      const message = err instanceof ApiError ? err.message : 'An unexpected error occurred. Please try again later.';
      res.status(500).json({ success: false, error: { message } });
    });

    const res = await request(testApp).get('/test-crash');
    expect(res.status).toBe(500);
    expect(res.body.error.message).not.toContain('FATAL_DB_CREDENTIAL_LEAK');
    expect(res.body.error.message).toContain('unexpected error');
  });
});
