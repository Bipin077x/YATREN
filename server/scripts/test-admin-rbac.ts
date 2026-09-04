import { PrismaClient, UserStatus } from '@prisma/client';
import { requirePermission } from '../src/middlewares/rbacMiddleware';
import { AuditService } from '../src/services/admin/AuditService';

const prisma = new PrismaClient();

async function runTest() {
  console.log('Starting Admin RBAC & Operations Tests...');

  // 1. Create a test user (Actor) who is a Content Admin (cannot suspend users)
  const actor = await prisma.user.create({
    data: { email: `content-admin-${Date.now()}@test.com`, password_hash: 'hash' }
  });

  const contentAdminProfile = await prisma.adminProfile.create({
    data: {
      user_id: actor.id,
      roles: ['CONTENT_ADMIN'],
      permissions: ['content.publish', 'content.read']
    }
  });

  // 2. Create a test user (Target) to be suspended
  const targetUser = await prisma.user.create({
    data: { email: `target-${Date.now()}@test.com`, password_hash: 'hash' }
  });

  // 3. Test RBAC Middleware Simulation
  console.log('1. Testing RBAC Middleware for "users.update" permission...');
  
  // Mock Express Request object
  const mockReq: any = { user: { id: actor.id } };
  let errorCaught = false;
  
  const mockNext = (err?: any) => {
    if (err) {
      errorCaught = true;
      if (err.status === 403) {
        console.log('   ✅ Passed: Middleware correctly blocked access (403 Forbidden).');
      } else {
        console.error(`   ❌ FAILED: Unexpected error status: ${err.status}`);
      }
    }
  };

  const middleware = requirePermission('users.update');
  await middleware(mockReq, {} as any, mockNext);

  if (!errorCaught) {
    console.error('   ❌ FAILED: Middleware allowed unauthorized access!');
  }

  // 4. Upgrade user to Super Admin and re-test
  console.log('2. Upgrading actor to SUPER_ADMIN...');
  await prisma.adminProfile.update({
    where: { id: contentAdminProfile.id },
    data: { roles: ['SUPER_ADMIN'] }
  });

  errorCaught = false;
  await middleware(mockReq, {} as any, mockNext);

  if (!errorCaught) {
    console.log('   ✅ Passed: Middleware allowed SUPER_ADMIN access bypassing specific permissions.');
  } else {
    console.error('   ❌ FAILED: Middleware blocked SUPER_ADMIN.');
  }

  // 5. Test Audit Logging
  console.log('3. Testing Audit Logging for Suspension...');
  await AuditService.logAction(actor.id, 'SUSPEND_USER', 'USER', targetUser.id, { reason: 'Violated terms' });
  
  const auditLogs = await prisma.auditLog.findMany({
    where: { entity_id: targetUser.id, action: 'SUSPEND_USER' }
  });

  if (auditLogs.length > 0) {
    console.log(`   ✅ Passed: Audit log successfully written. (Metadata: ${JSON.stringify(auditLogs[0].metadata)})`);
  } else {
    console.error('   ❌ FAILED: Audit log was not written.');
  }

  // Cleanup
  console.log('Cleaning up mock data...');
  await prisma.auditLog.deleteMany({ where: { entity_id: targetUser.id } });
  await prisma.adminProfile.delete({ where: { id: contentAdminProfile.id } });
  await prisma.user.delete({ where: { id: actor.id } });
  await prisma.user.delete({ where: { id: targetUser.id } });
  
  console.log('Tests completed.');
}

runTest()
  .catch(e => {
    console.error('Test aborted due to error:', e);
    process.exit(1); 
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
