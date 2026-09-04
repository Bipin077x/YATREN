import { prisma } from '../../utils/db';
import { JobStatus, Prisma } from '@prisma/client';

export class CommunicationQueue {
  static async enqueue(
    userId: string | null,
    event: string,
    channel: 'EMAIL' | 'SMS' | 'PUSH',
    payload: any,
    template?: string
  ) {
    const job = await prisma.communicationJob.create({
      data: {
        user_id: userId,
        event,
        channel,
        payload: payload as Prisma.InputJsonValue,
        template,
        status: JobStatus.QUEUED
      }
    });
    return job;
  }
}
