import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { requestLoggerMiddleware } from './middlewares/logger.middleware';
import { globalErrorHandler } from './middlewares/error.middleware';
import systemRouter from './routes/system.routes';
import itemsRouter from './routes/items.routes';
import { AppError } from './types/item.types';

const app = express();
const PORT = 3000;
const publicDir = path.join(process.cwd(), 'public');

// [1] static
app.use(express.static(publicDir));
app.use('/static', express.static(publicDir));
// [2] logger
app.use(requestLoggerMiddleware);
// [3] JSON body parser
app.use(express.json());
// [4] routers
app.use('/api/v1/system', systemRouter);
app.use('/api/v1/items', itemsRouter);
// [5] 404 fallback
app.use((req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});
// [6] global error handler (always last)
app.use(globalErrorHandler);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));