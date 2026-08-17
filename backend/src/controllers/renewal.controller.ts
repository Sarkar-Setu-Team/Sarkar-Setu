import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import RenewalModel from '../models/Renewal.model';

export const getMyRenewals = asyncHandler(async (req: AuthRequest, res: Response) => {
  const renewals = await RenewalModel.find({ userId: req.user!.userId }).populate('schemeId', 'name');
  return success(res, 200, 'Renewals fetched', renewals);
});

export const toggleRenewalReminder = asyncHandler(async (req: AuthRequest, res: Response) => {
  const renewal = await RenewalModel.findOneAndUpdate(
    { _id: req.params.id, userId: req.user!.userId },
    { reminderEnabled: req.body.reminderEnabled },
    { new: true }
  );
  return success(res, 200, 'Reminder preference updated', renewal);
});

export const markAsRenewed = asyncHandler(async (req: AuthRequest, res: Response) => {
  const renewal = await RenewalModel.findOneAndUpdate(
    { _id: req.params.id, userId: req.user!.userId },
    { status: 'renewed' },
    { new: true }
  );
  return success(res, 200, 'Marked as renewed', renewal);
});