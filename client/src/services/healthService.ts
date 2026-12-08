import { api } from './api';
import { ApiResponse, HealthStatus } from '@/types';

export async function fetchHealthStatus(): Promise<HealthStatus> {
  const response = await api.get<ApiResponse<HealthStatus>>('/health');
  return response.data.data;
}
