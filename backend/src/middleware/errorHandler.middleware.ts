import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { error } from '../utils/responseFormatter';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(`${req.method} ${req.path} - ${err.message}`, err.stack);

  const statusCode = (err as any).statusCode || 500;
  const message = process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message;

  return error(res, statusCode, message, process.env.NODE_ENV === 'production' ? null : err.stack);
};