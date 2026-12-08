import mongoose from 'mongoose';
import { env } from './env';

/**
 * Establishes the MongoDB Atlas connection.
 * Full schema registration and connection lifecycle are expanded in Phase 2.
 */
export async function connectDatabase(): Promise<void> {
  if (!env.MONGODB_URI) {
    console.warn('[DB] MONGODB_URI is not configured yet. Skipping database connection in Phase 1.');
    return;
  }

  await mongoose.connect(env.MONGODB_URI);
  console.log(`[DB] Connected to MongoDB: ${mongoose.connection.host}`);
}

export function getDatabaseStatus(): 'connected' | 'connecting' | 'disconnected' | 'unconfigured' {
  if (!env.MONGODB_URI) {
    return 'unconfigured';
  }

  switch (mongoose.connection.readyState) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    default:
      return 'disconnected';
  }
}
