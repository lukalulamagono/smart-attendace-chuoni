export enum UserRole {
  ADMIN = 'ADMIN',
  ASSISTANT_LECTURER = 'ASSISTANT_LECTURER',
  STUDENT = 'STUDENT',
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
}

export interface JwtPayload {
  userId: string;
  role: UserRole;
  email: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: unknown;
}
