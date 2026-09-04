import { prisma } from '../utils/db';
import { JobStatus, Prisma } from '@prisma/client';
import { EmailProvider, SmsProvider, PushProvider } from '../services/communication/Providers';

export class CommunicationWorker {
  static async processPendingJobs() {
    const jobs = await prisma.communicationJob.findMany({
      where: {
        status: JobStatus.QUEUED,
        OR: [
          { scheduled_for: null },
          { scheduled_for: { lte: new Date() } }
        ]
      },
      take: 50 // Batch size
    });

    for (const job of jobs) {
      await this.processJob(job);
    }
  }

  static async processJob(job: any) {
    // Mark as processing
    await prisma.communicationJob.update({
      where: { id: job.id },
      data: { status: JobStatus.PROCESSING }
    });

    let result: { success: boolean; providerRef?: string; error?: string } = { success: false };

    try {
      const payload = job.payload as any;

      if (job.channel === 'EMAIL') {
        const to = payload.to || (await prisma.user.findUnique({ where: { id: job.user_id } }))?.email;
        if (!to) throw new Error('Missing email destination');
        result = await EmailProvider.sendEmail(to, job.template || 'default', payload);
      } 
      else if (job.channel === 'SMS') {
        const to = payload.to;
        if (!to) throw new Error('Missing SMS destination');
        result = await SmsProvider.sendSms(to, payload.message);
      } 
      else if (job.channel === 'PUSH') {
        // Fetch user's device tokens
        const tokens = await prisma.deviceToken.findMany({ where: { user_id: job.user_id } });
        if (tokens.length === 0) throw new Error('No device tokens found');
        
        // For simplicity, just send to the first token or iterate
        for (const tokenRecord of tokens) {
          result = await PushProvider.sendPush(tokenRecord.token, payload.title, payload.body, payload);
          // Real app: handle invalid tokens and revoke them
        }
      }

      if (result.success) {
        await prisma.communicationJob.update({
          where: { id: job.id },
          data: {
            status: JobStatus.DELIVERED,
            provider_ref: result.providerRef,
            sent_at: new Date(),
            delivered_at: new Date()
          }
        });
      } else {
        throw new Error(result.error || 'Provider returned false');
      }

    } catch (err: any) {
      const isFinalAttempt = job.retries >= job.max_retries;
      await prisma.communicationJob.update({
        where: { id: job.id },
        data: {
          status: isFinalAttempt ? JobStatus.FAILED : JobStatus.QUEUED,
          retries: { increment: 1 },
          error_message: err.message
        }
      });
    }
  }
}

// In a real environment, this would run on a setInterval or Cron
// setInterval(() => CommunicationWorker.processPendingJobs(), 10000);
