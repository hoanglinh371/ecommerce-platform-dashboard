import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getOrders, getOrder, updateOrder } from '../api';
import type { OrderQuery, UpdateOrderData } from '../types';
import { useNotification } from '@/contexts/message.context';
import { getApiErrorMessage } from '@/lib/utils';
import { QUERY_KEYS } from '@/lib/constants';

export function useOrders(query: OrderQuery) {
  return useQuery({
    queryKey: [QUERY_KEYS.ORDERS, query],
    queryFn: () => getOrders(query),
  });
}

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.ORDERS, id],
    queryFn: () => getOrder(id!),
    enabled: !!id,
  });
}

export function useUpdateOrder() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOrderData }) =>
      updateOrder(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ORDERS] });
      notification.success({ message: 'Order updated successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to update order'),
      });
    },
  });
}
