import { PrismaClient, NotificationPriority } from '@prisma/client';
import { NotificationService } from '../src/services/communication/NotificationService';
import { CommunicationWorker } from '../src/workers/communicationWorker';

const prisma = new PrismaClient();

async function runTest() {
  console.log('Starting Notification Engine Tests...');

  // 1. Create a test user
  const user = await prisma.user.create({
    data: { email: `notify-test-${Date.now()}@test.com`, password_hash: 'hash' }
  });

  // 2. Register a device token for push
  await prisma.deviceToken.create({
    data: { user_id: user.id, token: `push_token_${Date.now()}` }
  });

  // 3. Set preferences (Opt-out of Marketing SMS, but keep Email)
  await prisma.notificationPreference.create({
    data: {
      user_id: user.id,
      category: 'MARKETING',
      email: true,
      sms: false,
      push: true,
      in_app: true
    }
  });

  console.log('1. Dispatching MARKETING Notification...');
  await NotificationService.dispatch({
    userId: user.id,
    type: 'MARKETING',
    title: 'Special Offer',
    message: 'Get 50% off your next trip!'
  });

  console.log('2. Dispatching SECURITY Notification (Critical)...');
  await NotificationService.dispatch({
    userId: user.id,
    type: 'SECURITY',
    title: 'New Login Detected',
    message: 'Someone logged into your account.',
    priority: NotificationPriority.CRITICAL
  });

  // 4. Process Background Queue
  console.log('3. Running Communication Worker (Processing Queue)...');
  await CommunicationWorker.processPendingJobs();

  // 5. Verify Results
  const inAppNotifications = await prisma.notification.findMany({ where: { user_id: user.id } });
  console.log(`-> Created ${inAppNotifications.length} In-App Notifications (Expected: 2)`);

  const jobs = await prisma.communicationJob.findMany({ where: { user_id: user.id } });
  console.log(`-> Processed ${jobs.length} Background Jobs`);
  
  for (const job of jobs) {
    console.log(`   - [${job.channel}] Status: ${job.status} (Provider Ref: ${job.provider_ref})`);
  }

  // Ensure Marketing SMS was NOT queued because of preferences, but Security SMS WAS queued.
  const smsJobs = jobs.filter(j => j.channel === 'SMS');
  console.log(`-> SMS Jobs Created: ${smsJobs.length} (Expected: 1 for Security only)`);
  if (smsJobs.length === 1 && smsJobs[0].event === 'SECURITY') {
    console.log('   ✅ Preferences evaluated correctly!');
  } else {
    console.error('   ❌ Preferences evaluation failed.');
  }

  // Cleanup
  await prisma.user.delete({ where: { id: user.id } });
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
