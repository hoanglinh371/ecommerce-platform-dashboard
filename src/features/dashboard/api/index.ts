import type { DashboardStats } from '@/features/dashboard/types';
import { axiosClient } from '@/lib/axios-client';
import type { SuccessResponse } from '@/lib/types';

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await axiosClient.get<SuccessResponse<DashboardStats>>(
    '/admin/dashboard/stats',
  );
  return data.data;
};
