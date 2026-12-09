import { Router } from 'express';
import { AppError } from '../types/item.types';

const router = Router();

router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

router.get('/error-test', (req, res, next) => {
  next(new AppError('Demo server error', 500));
});

export default router;