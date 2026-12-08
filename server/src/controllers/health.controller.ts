import { Request, Response } from 'express';
import { getDatabaseStatus } from '../config/database';
import { env } from '../config/env';
import { sendSuccess } from '../utils/apiResponse';

export function getHealth(_req: Request, res: Response): void {
  sendSuccess(
    res,
    {
      service: 'SMART ATTENDANCE CHUONI API',
      status: 'operational',
      environment: env.NODE_ENV,
      database: getDatabaseStatus(),
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
    },
    'API is healthy'
  );
}
