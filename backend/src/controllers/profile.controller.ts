import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import UserModel from '../models/User.model';

export const updateProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await UserModel.findByIdAndUpdate(
    req.user!.userId,
    { profile: req.body },
    { new: true }
  );
  return success(res, 200, 'Profile details saved', user?.profile);
});

export const getProfileCompletionStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await UserModel.findById(req.user!.userId);
  const profile = user?.profile || {};

  const importantFields = ['age', 'state', 'occupation', 'annualIncome', 'category'];
  const filledCount = importantFields.filter((f) => (profile as any)[f] !== undefined).length;
  const completionPercent = Math.round((filledCount / importantFields.length) * 100);

  return success(res, 200, 'Profile completion status', { completionPercent, profile });
});