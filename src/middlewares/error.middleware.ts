import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types';

export function globalErrorHandler(err: Error, req: Request, res: Response, _next: NextFunction) {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message: err.message,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });
}