import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success, error } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import UserModel from '../models/User.model';

export const getCurrentUser = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await UserModel.findById(req.user!.userId);
  if (!user) return error(res, 404, 'User not found');
  return success(res, 200, 'User fetched', user);
});

export const updateCurrentUser = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await UserModel.findByIdAndUpdate(req.user!.userId, req.body, { new: true });
  return success(res, 200, 'Profile updated', user);
});