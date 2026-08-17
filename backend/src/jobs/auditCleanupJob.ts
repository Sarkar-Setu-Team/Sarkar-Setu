import cron from 'node-cron';
import AuditLogModel from '../models/AuditLog.model';
import { logger } from '../utils/logger';

const RETENTION_DAYS = 180;

// Runs weekly (Sunday midnight) — purges audit logs older than retention period to keep DB lean
export const startAuditCleanupJob = () => {
  cron.schedule('0 0 * * 0', async () => {
    logger.info('Running audit log cleanup job...');

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - RETENTION_DAYS);

    const result = await AuditLogModel.deleteMany({ createdAt: { $lt: cutoffDate } });
    logger.info(`Audit cleanup: removed ${result.deletedCount} old records`);
  });
};