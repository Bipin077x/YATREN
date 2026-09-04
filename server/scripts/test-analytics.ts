import { PrismaClient } from '@prisma/client';
import { AnalyticsService } from '../src/services/analytics/AnalyticsService';
import { AnalyticsWorker } from '../src/workers/analyticsWorker';

const prisma = new PrismaClient();

async function runTest() {
  console.log('Starting Analytics Engine Tests...');
  const testUserId = 'test-user-id';

  // 1. Test Client Ingestion (Valid)
  console.log('1. Tracking valid client event...');
  await AnalyticsService.trackClientEvent('destination_viewed', { destinationId: 'dest-1' }, testUserId);
  
  // 2. Test Client Ingestion (Invalid - should be dropped)
  console.log('2. Tracking invalid client event (should be ignored)...');
  await AnalyticsService.trackClientEvent('random_garbage_event', { foo: 'bar' });

  // 3. Test PII Sanitization
  console.log('3. Tracking event with PII (should be sanitized)...');
  await AnalyticsService.trackClientEvent('search_performed', { query: 'hotels', password: 'dummy' }, testUserId);

  // 4. Test Server Ingestion (Trusted Revenue)
  console.log('4. Tracking server-side financial event...');
  await AnalyticsService.trackServerEvent('booking_confirmed', { bookingId: 'b-1', price: 1500.50 }, testUserId);

  const rawEvents = await prisma.analyticsEvent.findMany({ where: { user_id: testUserId } });
  
  const hasValidEvent = rawEvents.some(e => e.event_name === 'destination_viewed');
  const hasInvalidEvent = rawEvents.some(e => e.event_name === 'random_garbage_event');
  const hasSanitizedEvent = rawEvents.some(e => e.event_name === 'search_performed' && !(e.properties as any).password);
  const hasRevenueEvent = rawEvents.some(e => e.event_name === 'booking_confirmed');

  console.log(`   Client Event Saved: ${hasValidEvent}`);
  console.log(`   Invalid Event Dropped: ${!hasInvalidEvent}`);
  console.log(`   PII Sanitized: ${hasSanitizedEvent}`);
  console.log(`   Server Event Saved: ${hasRevenueEvent}`);

  if (hasValidEvent && !hasInvalidEvent && hasSanitizedEvent && hasRevenueEvent) {
    console.log('   ✅ Passed: Event ingestion logic is secure and functional.');
  } else {
    console.error('   ❌ FAILED: Event ingestion logic failed.');
  }

  // 5. Test Background Aggregation
  console.log('5. Running Daily Aggregation Worker...');
  await AnalyticsWorker.aggregateDailyKPIs();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const aggregates = await prisma.analyticsAggregate.findMany({ where: { date: today } });
  
  const revenueAgg = aggregates.find(a => a.metric_name === 'daily_revenue');
  const activeUsersAgg = aggregates.find(a => a.metric_name === 'daily_active_users');

  if (revenueAgg?.value === 1500.50 && activeUsersAgg && activeUsersAgg.value > 0) {
    console.log(`   ✅ Passed: Worker successfully aggregated KPIs. Revenue: $${revenueAgg.value}, Active Users: ${activeUsersAgg.value}`);
  } else {
    console.error('   ❌ FAILED: Worker failed to aggregate correctly.');
  }

  // Cleanup
  console.log('Cleaning up mock data...');
  await prisma.analyticsEvent.deleteMany({ where: { user_id: testUserId } });
  await prisma.analyticsAggregate.deleteMany({ where: { date: today } });
  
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
