import { Request, Response, NextFunction } from "express";

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const now = new Date();
  const log = `[${now.toISOString()}] ${req.method} ${req.originalUrl}`;
  console.log(log);
  next();
};
