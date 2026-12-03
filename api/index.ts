import type { Request, Response } from 'express';
import app from '../server/app.js';
import { connectDB, isDbConnected } from '../server/config/db.js';

export default async function handler(req: Request, res: Response) {
  if (!isDbConnected()) {
    await connectDB();
  }
  return app(req, res);
}
