import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types';

export function requireStudentHeader(req: Request, res: Response, next: NextFunction) {
  const id = req.header('x-student-id');
  if (!id || id.trim() === '') {
    return next(new AppError('Missing x-student-id header', 401));
  }
  next();
}

export function validateNewItem(req: Request, res: Response, next: NextFunction) {
  const { name, price } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length < 2) {
    return next(new AppError('name must be a string with at least 2 characters', 400));
  }
  if (typeof price !== 'number' || price <= 0) {
    return next(new AppError('price must be a number greater than 0', 400));
  }
  next();
}