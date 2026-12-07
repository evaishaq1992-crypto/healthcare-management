import { Request, Response, NextFunction } from 'express';

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}

export function authorize(roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    next();
  };
}