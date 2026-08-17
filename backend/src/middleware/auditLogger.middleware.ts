import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';
import AuditLogModel from '../models/AuditLog.model';

// Attach this to admin routes that mutate data — logs who did what, for accountability
export const logAdminAction = (action: string, targetType: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    res.on('finish', async () => {
      if (res.statusCode < 400 && req.user) {
        await AuditLogModel.create({
          adminId: req.user.userId,
          action,
          targetType,
          targetId: req.params.id || undefined,
          metadata: { method: req.method, path: req.path },
        });
      }
    });
    next();
  };
};