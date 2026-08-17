import cron from 'node-cron';
import { checkAndSendRenewalReminders } from '../services/renewalEngine/renewalReminderScheduler';
import { logger } from '../utils/logger';

// Runs once daily at 9 AM
export const startRenewalReminderJob = () => {
  cron.schedule('0 9 * * *', async () => {
    logger.info('Running renewal reminder job...');
    await checkAndSendRenewalReminders();
    logger.info('Renewal reminder job completed');
  });
};