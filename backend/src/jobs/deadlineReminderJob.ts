import cron from 'node-cron';
import ApplicationModel from '../models/Application.model';
import DeadlineModel from '../models/Deadline.model';
import UserModel from '../models/User.model';
import { daysBetween } from '../utils/dateHelpers';
import { inAppNotificationService } from '../services/notification/inAppNotificationService';
import { emailService } from '../services/notification/emailService';
import { logger } from '../utils/logger';

const ALERT_TRIGGER_DAYS = [15, 5, 1];

// Runs once daily at 8 AM — checks all eligible applications for approaching deadlines
export const startDeadlineReminderJob = () => {
  cron.schedule('0 8 * * *', async () => {
    logger.info('Running deadline reminder job...');

    const applications = await ApplicationModel.find({ status: 'eligible' });

    for (const app of applications) {
      const deadlines = await DeadlineModel.find({ schemeId: app.schemeId, deadlineDate: { $gte: new Date() } });

      for (const deadline of deadlines) {
        const daysLeft = daysBetween(new Date(), deadline.deadlineDate);

        if (ALERT_TRIGGER_DAYS.includes(daysLeft)) {
          const user = await UserModel.findById(app.userId);
          if (!user) continue;

          await inAppNotificationService.create({
            userId: app.userId.toString(),
            title: 'Deadline Approaching',
            message: `${deadline.title} deadline is in ${daysLeft} days.`,
            type: 'deadline',
            relatedSchemeId: app.schemeId.toString(),
          });

          await emailService.sendDeadlineAlert(user.email, user.fullName, deadline.title, daysLeft);
        }
      }
    }

    logger.info('Deadline reminder job completed');
  });
};