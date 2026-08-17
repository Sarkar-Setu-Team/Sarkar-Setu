import NotificationModel from '../../models/Notification.model';

interface CreateNotificationInput {
  userId: string;
  title: string;
  message: string;
  type: 'deadline' | 'renewal' | 'eligibility' | 'system' | 'broadcast';
  relatedSchemeId?: string;
}

export const inAppNotificationService = {
  create: async (input: CreateNotificationInput) => {
    return NotificationModel.create(input);
  },

  getForUser: async (userId: string, unreadOnly: boolean = false) => {
    const filter: Record<string, unknown> = { userId };
    if (unreadOnly) filter.isRead = false;
    return NotificationModel.find(filter).sort({ createdAt: -1 }).limit(50);
  },

  markAsRead: async (notificationId: string) => {
    return NotificationModel.findByIdAndUpdate(notificationId, { isRead: true }, { new: true });
  },

  markAllAsRead: async (userId: string) => {
    return NotificationModel.updateMany({ userId, isRead: false }, { isRead: true });
  },
};