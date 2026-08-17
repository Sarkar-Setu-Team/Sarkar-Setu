import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import { inAppNotificationService } from '../services/notification/inAppNotificationService';

export const getMyNotifications = asyncHandler(async (req: AuthRequest, res: Response) => {
  const notifications = await inAppNotificationService.getForUser(req.user!.userId);
  return success(res, 200, 'Notifications fetched', notifications);
});

export const markNotificationRead = asyncHandler(async (req: AuthRequest, res: Response) => {
  const notification = await inAppNotificationService.markAsRead(req.params.id);
  return success(res, 200, 'Marked as read', notification);
});

export const markAllRead = asyncHandler(async (req: AuthRequest, res: Response) => {
  await inAppNotificationService.markAllAsRead(req.user!.userId);
  return success(res, 200, 'All notifications marked as read');
});