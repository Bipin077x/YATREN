import { PrismaClient } from '@prisma/client';
import { EnvironmentService } from '../src/services/environment/EnvironmentService';
import { EnvironmentalWorker } from '../src/workers/environmentalWorker';

const prisma = new PrismaClient();

async function runTest() {
  console.log('Starting Environmental Engine Tests...');

  // 1. Test Weather Caching
  console.log('1. Fetching weather for Ranchi (23.34, 85.31)...');
  const weather1 = await EnvironmentService.getWeather(23.34, 85.31);
  console.log(`   Result 1 Cached: ${weather1.cached} (Expected: false)`);
  
  if (weather1.cached) {
    console.error('   ❌ FAILED: First weather fetch should not be cached.');
  } else {
    console.log('   ✅ Passed: First fetch hit the provider.');
  }

  const weather2 = await EnvironmentService.getWeather(23.34, 85.31);
  console.log(`   Result 2 Cached: ${weather2.cached} (Expected: true)`);
  
  if (!weather2.cached) {
    console.error('   ❌ FAILED: Second weather fetch should be cached.');
  } else {
    console.log('   ✅ Passed: Second fetch successfully hit the cache.');
  }

  // 2. Test Alert Ingestion
  console.log('2. Running Background Ingestion Worker...');
  await EnvironmentalWorker.pollEnvironmentalAlerts();
  
  const alerts = await EnvironmentService.getActiveAlerts(23.34, 85.31, 50);
  console.log(`   Found ${alerts.length} active alerts near Ranchi.`);
  
  if (alerts.length > 0) {
    console.log(`   ✅ Passed: Ingested alert found. Title: "${alerts[0].title}"`);
  } else {
    console.error('   ❌ FAILED: Expected an alert but found none.');
  }

  // Cleanup
  console.log('Cleaning up mock data...');
  await prisma.weatherCache.deleteMany({});
  await prisma.environmentalAlert.deleteMany({});
  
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
