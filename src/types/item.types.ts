export interface Item {
  id: number;
  name: string;
  price: number;
}

export class AppError extends Error {
  constructor(message: string, public statusCode: number = 500) {
    super(message);
    this.name = 'AppError';
  }
}