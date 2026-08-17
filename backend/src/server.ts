import app from './app';
import { connectDB } from './config/db.config';
import { env } from './config/env.config';
import { verifyEmailConnection } from './config/email.config';
import { logger } from './utils/logger';
import { startDeadlineReminderJob } from './jobs/deadlineReminderJob';
import { startRenewalReminderJob } from './jobs/renewalReminderJob';
import { startAuditCleanupJob } from './jobs/auditCleanupJob';

const startServer = async (): Promise<void> => {
  await connectDB();
  await verifyEmailConnection();

  startDeadlineReminderJob();
  startRenewalReminderJob();
  startAuditCleanupJob();

  app.listen(env.port, () => {
    logger.info(`Sarkar Setu backend running on port ${env.port} (${env.nodeEnv})`);
  });
};

startServer().catch((err) => {
  logger.error('Failed to start server:', err);
  process.exit(1);
});