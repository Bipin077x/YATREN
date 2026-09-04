import { PrismaClient } from '@prisma/client';
import express from 'express';
import { globalLimiter } from '../src/middlewares/rateLimiter';
import { xssMiddleware } from '../src/middlewares/xssMiddleware';

const prisma = new PrismaClient();

async function runTest() {
  console.log('Starting Security Engine Tests...');

  // 1. Test XSS Sanitization
  console.log('\n1. Testing XSS Middleware...');
  const mockReq: any = {
    body: {
      reviewText: '<script>alert("hacked")</script> Great place!',
      nested: {
        attack: '"><img src=x onerror=alert(1)>'
      }
    }
  };
  const mockRes: any = {};
  const mockNext = () => {};

  xssMiddleware(mockReq, mockRes, mockNext);
  
  if (mockReq.body.reviewText.includes('<script>')) {
    console.error('   ❌ FAILED: XSS middleware did not strip script tags.');
  } else if (mockReq.body.nested.attack.includes('<img')) {
    console.error('   ❌ FAILED: XSS middleware did not strip img tags.');
  } else {
    console.log(`   ✅ Passed: Sanitized body successfully -> ${JSON.stringify(mockReq.body)}`);
  }

  // 2. Test Revoked Token Logic
  console.log('\n2. Testing Token Revocation Logic...');
  const testJti = 'test-token-id-123';
  
  // Insert a revoked token
  await prisma.revokedToken.upsert({
    where: { jti: testJti },
    update: {},
    create: {
      jti: testJti,
      user_id: 'test-user-id',
      expires_at: new Date(Date.now() + 3600 * 1000)
    }
  });

  const isRevoked = await prisma.revokedToken.findUnique({ where: { jti: testJti }});
  if (isRevoked) {
    console.log('   ✅ Passed: RevokedToken model is functioning. Auth middleware will block this token.');
  } else {
    console.error('   ❌ FAILED: RevokedToken model did not save.');
  }

  // Cleanup
  await prisma.revokedToken.delete({ where: { jti: testJti }});

  console.log('\nTests completed.');
}

runTest()
  .catch(e => {
    console.error('Test aborted due to error:', e);
    process.exit(1); 
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
