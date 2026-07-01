import { axiosClient } from '@/lib/axios-client';
import type { SuccessResponse } from '@/lib/types';
import type {
  OrderDetail,
  OrderListItem,
  OrderQuery,
  PaginatedResponse,
  UpdateOrderData,
} from '../types';

export const getOrders = async (
  query: OrderQuery,
): Promise<PaginatedResponse<OrderListItem>> => {
  const { data } = await axiosClient.get('/admin/orders', { params: query });
  return data;
};

export const getOrder = async (id: string): Promise<OrderDetail> => {
  const { data } = await axiosClient.get<SuccessResponse<OrderDetail>>(
    `/admin/orders/${id}`,
  );
  return data.data;
};

export const updateOrder = async (
  id: string,
  payload: UpdateOrderData,
): Promise<OrderDetail> => {
  const { data } = await axiosClient.patch<SuccessResponse<OrderDetail>>(
    `/admin/orders/${id}`,
    payload,
  );
  return data.data;
};
