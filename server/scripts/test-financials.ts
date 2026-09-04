import { PrismaClient, OrderStatus, PaymentStatus } from '@prisma/client';
import { PaymentService } from '../src/services/payment/PaymentService';

const prisma = new PrismaClient();

async function runTest() {
  console.log('Starting Financial Engine Tests...');

  // Create mock order
  const user = await prisma.user.create({
    data: { email: `finance-test-${Date.now()}@test.com`, password_hash: 'hash' }
  });

  const order = await prisma.order.create({
    data: {
      user_id: user.id,
      status: OrderStatus.PENDING,
      subtotal: 100,
      tax: 5,
      shipping: 10,
      discount: 0,
      total: 115,
      currency: 'INR'
    }
  });

  console.log(`1. Created mock order ${order.id} for 115 INR`);

  // Create intent
  const intent = await PaymentService.createIntent(user.id, 'ORDER', order.id, `idem-${Date.now()}`);
  console.log(`2. Created intent. Provider Reference: ${intent.provider_reference}`);

  // Test Webhook Success Idempotency
  console.log('3. Triggering webhook for success (1st time)');
  const captured1 = await PaymentService.processPaymentSuccess(intent.provider_reference, 115, 'INR');
  console.log(`   Payment status: ${captured1.status}`);

  console.log('4. Triggering webhook for success AGAIN (Idempotency check)');
  const captured2 = await PaymentService.processPaymentSuccess(intent.provider_reference, 115, 'INR');
  console.log(`   Payment status: ${captured2.status} (Should be CAPTURED, no error thrown)`);

  // Verify Ledger
  const ledgerEntries = await prisma.ledgerEntry.findMany({
    where: { payment_id: captured1.id }
  });
  console.log(`5. Ledger Entries Found: ${ledgerEntries.length} (Expected: 1)`);
  if (ledgerEntries.length === 1) {
     console.log(`   Ledger Entry Amount: ${ledgerEntries[0].amount} ${ledgerEntries[0].type}`);
  } else {
     console.error('   ❌ FAILED: Duplicate ledger entries created for same payment');
  }

  // Cleanup
  await prisma.user.delete({ where: { id: user.id }, include: { orders: true, payments: true } });
  console.log('Test completed and cleaned up.');
}

runTest()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
