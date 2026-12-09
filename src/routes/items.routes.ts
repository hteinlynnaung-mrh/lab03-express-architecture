import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import { Item, AppError } from '../types/item.types';
import { requireStudentHeader, validateNewItem } from '../middlewares/validator.middleware';

const router = Router();
const items: Item[] = [{ id: 1, name: 'Notebook', price: 59 }];
let nextId = 2;

router.get('/', (req: Request, res: Response) => {
  res.json(items);
});

router.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  const item = items.find(i => i.id === Number(req.params.id));
  if (!item) return next(new AppError('Item not found', 404));
  res.json(item);
});

router.post('/', requireStudentHeader, validateNewItem, (req: Request, res: Response) => {
  const item: Item = { id: nextId++, name: req.body.name, price: req.body.price };
  items.push(item);
  res.status(201).json(item);
});

router.delete('/:id', requireStudentHeader, (req: Request, res: Response, next: NextFunction) => {
  const idx = items.findIndex(i => i.id === Number(req.params.id));
  if (idx === -1) return next(new AppError('Item not found', 404));
  const [removed] = items.splice(idx, 1);
  res.json(removed);
});

export default router;