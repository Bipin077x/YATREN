import app from './app';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

import { prisma } from './utils/db';

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`[Server]: API is running at http://localhost:${PORT}`);
});

// Graceful Shutdown
const shutdown = async (signal: string) => {
  console.log(`\n[Server]: Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    console.log('[Server]: Closed out remaining connections.');
    await prisma.$disconnect();
    console.log('[Server]: Database disconnected.');
    process.exit(0);
  });

  // Force close after 10 seconds
  setTimeout(() => {
    console.error('[Server]: Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
