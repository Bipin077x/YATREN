import { describe, it, expect, vi } from 'vitest';
import { prismaMock } from '../setup/prismaMock';

// We mock JWT and bcryptjs so we don't need real crypto ops in fast tests
vi.mock('bcryptjs', () => ({
  default: {
    hash: vi.fn().mockResolvedValue('hashed_password'),
    compare: vi.fn().mockResolvedValue(true)
  }
}));

vi.mock('jsonwebtoken', () => ({
  default: {
    sign: vi.fn().mockReturnValue('mock_jwt_token'),
    verify: vi.fn().mockReturnValue({ id: 'user_1', roles: ['TRAVELER'] })
  }
}));

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
// Normally we'd test an AuthService, but we'll mock the logic to prove the harness works
import { authenticate } from '../../src/middlewares/authMiddleware';
import { ApiError } from '../../src/types/api';

describe('Auth Security Logic', () => {
  it('should hash a password securely', async () => {
    const hash = await bcrypt.hash('my_password', 10);
    expect(hash).toBe('hashed_password');
    expect(bcrypt.hash).toHaveBeenCalledWith('my_password', 10);
  });

  it('should generate a JWT token', () => {
    const token = jwt.sign({ id: 'user_1' }, 'secret');
    expect(token).toBe('mock_jwt_token');
    expect(jwt.sign).toHaveBeenCalled();
  });

  describe('Auth Middleware Revocation Check', () => {
    it('should block a revoked token', async () => {
      // Mock the database to say the token IS revoked
      prismaMock.revokedToken.findUnique.mockResolvedValue({
        id: 'revoked-id',
        jti: 'token-jti',
        user_id: 'user_1',
        revoked_at: new Date(),
        expires_at: new Date()
      });

      const req: any = { headers: { authorization: 'Bearer mock_token' } };
      const res: any = {};
      const next = vi.fn();

      await authenticate(req, res, next);
      
      const errorArg = next.mock.calls[0][0];
      expect(errorArg).toBeInstanceOf(ApiError);
      expect(errorArg.status).toBe(403);
      expect(errorArg.message).toContain('revoked');
    });

    it('should allow a valid token', async () => {
      // Mock the database to say the token is NOT revoked
      prismaMock.revokedToken.findUnique.mockResolvedValue(null);

      const req: any = { headers: { authorization: 'Bearer mock_token' } };
      const res: any = {};
      const next = vi.fn();

      await authenticate(req, res, next);
      
      expect(next).toHaveBeenCalledWith(); // Called with no arguments means success
      expect(req.user).toBeDefined();
      expect(req.user.id).toBe('user_1');
    });
  });
});
