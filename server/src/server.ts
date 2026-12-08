import app from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';

async function startServer(): Promise<void> {
  try {
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
      console.log(
        `[SERVER] SMART ATTENDANCE CHUONI API running on http://localhost:${env.PORT} (${env.NODE_ENV})`
      );
    });

    const shutdown = (signal: string) => {
      console.log(`[SERVER] ${signal} received. Shutting down gracefully...`);
      server.close(() => {
        console.log('[SERVER] HTTP server closed.');
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('[SERVER] Failed to start server:', error);
    process.exit(1);
  }
}

void startServer();
