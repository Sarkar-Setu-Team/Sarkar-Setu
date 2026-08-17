import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../services/auth/tokenService';
import { error } from '../utils/responseFormatter';

export interface AuthRequest extends Request {
  user?: { userId: string; role: 'citizen' | 'admin' };
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return error(res, 401, 'No authentication token provided');
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (err) {
    return error(res, 401, 'Invalid or expired token');
  }
};