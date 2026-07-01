import { axiosClient } from '@/lib/axios-client';
import type { PaginatedResponse, SuccessResponse } from '@/lib/types';
import type { CustomerListItem, CustomerDetail, CustomerQuery } from '../types';

export const getCustomers = async (
  query: CustomerQuery,
): Promise<PaginatedResponse<CustomerListItem>> => {
  const { data } = await axiosClient.get('/admin/customers', { params: query });
  return data;
};

export const getCustomer = async (id: string): Promise<CustomerDetail> => {
  const { data } = await axiosClient.get<SuccessResponse<CustomerDetail>>(
    `/admin/customers/${id}`,
  );
  return data.data;
};
