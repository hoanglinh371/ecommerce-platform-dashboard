import { useQuery } from '@tanstack/react-query';
import { getCustomers, getCustomer } from '../api';
import type { CustomerQuery } from '../types';
import { QUERY_KEYS } from '@/lib/constants';

export function useCustomers(query: CustomerQuery = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.CUSTOMERS, query],
    queryFn: () => getCustomers(query),
  });
}

export function useCustomer(id: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.CUSTOMERS, id],
    queryFn: () => getCustomer(id!),
    enabled: !!id,
  });
}
