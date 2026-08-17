import RenewalModel from '../../models/Renewal.model';
import { daysBetween } from '../../utils/dateHelpers';
import { inAppNotificationService } from '../notification/inAppNotificationService';
import { emailService } from '../notification/emailService';
import UserModel from '../../models/User.model';

const REMINDER_TRIGGER_DAYS = [15, 7, 1]; // send reminders at these day-marks before due date

export const checkAndSendRenewalReminders = async (): Promise<void> => {
  const pendingRenewals = await RenewalModel.find({ status: 'pending', reminderEnabled: true });

  for (const renewal of pendingRenewals) {
    const daysLeft = daysBetween(new Date(), renewal.renewalDueDate);

    if (REMINDER_TRIGGER_DAYS.includes(daysLeft)) {
      const user = await UserModel.findById(renewal.userId);
      if (!user) continue;

      const message = `Your benefit renewal is due in ${daysLeft} days.`;

      await inAppNotificationService.create({
        userId: renewal.userId.toString(),
        title: 'Renewal Reminder',
        message,
        type: 'renewal',
        relatedSchemeId: renewal.schemeId.toString(),
      });

      await emailService.sendRenewalReminder(user.email, user.fullName, message);

      renewal.lastReminderSentAt = new Date();
      await renewal.save();
    }

    if (daysLeft < 0 && renewal.status === 'pending') {
      renewal.status = 'overdue';
      await renewal.save();
    }
  }
};