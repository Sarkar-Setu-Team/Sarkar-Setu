import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import ApplicationModel from '../models/Application.model';
import DeadlineModel from '../models/Deadline.model';
import { getUpcomingDeadlines } from '../services/deadlineEngine/deadlineStatusCalculator';

export const getMyDeadlines = asyncHandler(async (req: AuthRequest, res: Response) => {
  const applications = await ApplicationModel.find({ userId: req.user!.userId, status: 'eligible' });
  const schemeIds = applications.map((a) => a.schemeId.toString());

  const deadlines = await getUpcomingDeadlines(schemeIds);
  return success(res, 200, 'Deadlines fetched', deadlines);
});

export const createDeadline = asyncHandler(async (req: Request, res: Response) => {
  const deadline = await DeadlineModel.create(req.body);
  return success(res, 201, 'Deadline created', deadline);
});

export const updateDeadline = asyncHandler(async (req: Request, res: Response) => {
  const deadline = await DeadlineModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
  return success(res, 200, 'Deadline updated', deadline);
});