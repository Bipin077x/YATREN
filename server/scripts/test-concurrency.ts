import { PrismaClient, ProductStatus, Role, UserStatus } from '@prisma/client';
import { CheckoutService } from '../src/services/marketplace/CheckoutService';
import { ProductService } from '../src/services/marketplace/ProductService';
import { CartService } from '../src/services/marketplace/CartService';

const prisma = new PrismaClient();

async function runTest() {
  console.log('Starting Concurrency Test...');

  // 1. Setup Data
  const artisan = await prisma.user.create({
    data: {
      email: `artisan-${Date.now()}@test.com`,
      password_hash: 'hash',
      status: UserStatus.ACTIVE,
      roles: [Role.ARTISAN],
      artisanProfile: {
        create: { business_name: 'Test Artisan' }
      }
    }
  });

  const product = await ProductService.createProduct(artisan.id, {
    name: 'Concurrency Test Product',
    slug: `test-product-${Date.now()}`,
    description: 'Testing inventory race conditions',
    categories: ['Handicrafts'],
    variants: [
      {
        sku: `SKU-${Date.now()}`,
        price: 100,
        initial_inventory: 1 // ONLY 1 ITEM AVAILABLE
      }
    ]
  });

  // Mark product as published
  await prisma.product.update({
    where: { id: product.id },
    data: { status: ProductStatus.PUBLISHED }
  });

  const variant = await prisma.productVariant.findFirst({
    where: { product_id: product.id },
    include: { inventory: true }
  });

  if (!variant || !variant.inventory) throw new Error('Variant/Inventory missing');

  console.log(`Product created with 1 inventory. Variant ID: ${variant.id}`);

  // 2. Create multiple users attempting to buy the same item
  const users = await Promise.all([
    prisma.user.create({ data: { email: `buyer1-${Date.now()}@test.com`, password_hash: 'hash' } }),
    prisma.user.create({ data: { email: `buyer2-${Date.now()}@test.com`, password_hash: 'hash' } }),
    prisma.user.create({ data: { email: `buyer3-${Date.now()}@test.com`, password_hash: 'hash' } })
  ]);

  // 3. Add to cart for all users
  for (const user of users) {
    await CartService.addItem(user.id, variant.id, 1);
  }
  console.log('Added 1 item to 3 different carts.');

  // 4. Trigger simultaneous checkout
  console.log('Triggering concurrent checkouts...');
  const checkoutPromises = users.map(user => 
    CheckoutService.checkout(user.id, `idempotency-${user.id}-${Date.now()}`, { address: 'Test' })
      .then(() => ({ user: user.id, success: true }))
      .catch(err => ({ user: user.id, success: false, error: err.message }))
  );

  const results = await Promise.all(checkoutPromises);

  // 5. Verify results
  const successes = results.filter(r => r.success);
  const failures = results.filter(r => !r.success);

  console.log('--- Results ---');
  console.log(`Successes: ${successes.length} (Expected: 1)`);
  console.log(`Failures: ${failures.length} (Expected: 2)`);

  const updatedInventory = await prisma.inventory.findUnique({ where: { id: variant.inventory.id } });
  
  console.log(`Final Inventory Available: ${updatedInventory?.available} (Expected: 0)`);
  console.log(`Final Inventory Sold: ${updatedInventory?.sold} (Expected: 1)`);

  if (successes.length === 1 && updatedInventory?.available === 0) {
    console.log('✅ TEST PASSED: Inventory race condition prevented.');
  } else {
    console.log('❌ TEST FAILED: Race condition occurred or logic is flawed.');
  }

  // Cleanup (optional but good practice for test scripts)
  console.log('Cleaning up test data...');
  await prisma.user.deleteMany({
    where: { id: { in: [artisan.id, ...users.map(u => u.id)] } }
  });
  console.log('Cleanup complete.');
}

runTest()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
