export type UserRole = 'ADMIN' | 'ASSISTANT_LECTURER' | 'STUDENT';

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}

export interface HealthStatus {
  service: string;
  status: string;
  environment: string;
  database: 'connected' | 'connecting' | 'disconnected' | 'unconfigured';
  timestamp: string;
  uptimeSeconds: number;
}
