import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';
import { error } from '../utils/responseFormatter';

export const requireRole = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return error(res, 401, 'Not authenticated');
    }
    if (!allowedRoles.includes(req.user.role)) {
      return error(res, 403, 'You do not have permission to perform this action');
    }
    next();
  };
};