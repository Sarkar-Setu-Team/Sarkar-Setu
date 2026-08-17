import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success } from '../utils/responseFormatter';
import UserModel from '../models/User.model';
import SchemeModel from '../models/Scheme.model';
import ApplicationModel from '../models/Application.model';
import UserDocumentModel from '../models/UserDocument.model';
import AuditLogModel from '../models/AuditLog.model';

export const getDashboardStats = asyncHandler(async (req: Request, res: Response) => {
  const [totalCitizens, activeSchemes, eligibilityChecks, documentsVerified] = await Promise.all([
    UserModel.countDocuments({ role: 'citizen' }),
    SchemeModel.countDocuments({ isActive: true }),
    ApplicationModel.countDocuments(),
    UserDocumentModel.countDocuments({ status: 'available' }),
  ]);

  return success(res, 200, 'Dashboard stats fetched', {
    totalCitizens,
    activeSchemes,
    eligibilityChecks,
    documentsVerified,
  });
});

export const listAllUsers = asyncHandler(async (req: Request, res: Response) => {
  const users = await UserModel.find({ role: 'citizen' }).limit(100);
  return success(res, 200, 'Users fetched', users);
});

export const getAuditLogs = asyncHandler(async (req: Request, res: Response) => {
  const logs = await AuditLogModel.find().populate('adminId', 'fullName email').sort({ createdAt: -1 }).limit(100);
  return success(res, 200, 'Audit logs fetched', logs);
});