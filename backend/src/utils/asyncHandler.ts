import { Request, Response, NextFunction, RequestHandler } from 'express';

// Wraps async controller functions so errors auto-forward to errorHandler middleware
export const asyncHandler = (fn: RequestHandler): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};