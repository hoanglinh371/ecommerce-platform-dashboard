import { getDashboardStats } from '@/features/dashboard/api';
import { QUERY_KEYS } from '@/lib/constants';
import { useQuery } from '@tanstack/react-query';

export function useDashboardStats() {
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD_STATS],
    queryFn: getDashboardStats,
    refetchInterval: 60_000, // auto-refresh every 60s
  });
}
