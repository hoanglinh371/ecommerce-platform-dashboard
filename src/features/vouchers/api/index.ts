import { axiosClient } from '@/lib/axios-client';
import type { PaginatedResponse, SuccessResponse } from '@/lib/types';
import type {
  VoucherListItem,
  VoucherDetail,
  CreateVoucherData,
  UpdateVoucherData,
  VoucherQuery,
} from '../types';

export const getVouchers = async (
  query: VoucherQuery,
): Promise<PaginatedResponse<VoucherListItem>> => {
  const { data } = await axiosClient.get('/admin/vouchers', { params: query });
  return data;
};

export const getVoucher = async (id: string): Promise<VoucherDetail> => {
  const { data } = await axiosClient.get<SuccessResponse<VoucherDetail>>(
    `/admin/vouchers/${id}`,
  );
  return data.data;
};

export const createVoucher = async (
  payload: CreateVoucherData,
): Promise<VoucherDetail> => {
  const { data } = await axiosClient.post<SuccessResponse<VoucherDetail>>(
    '/admin/vouchers',
    payload,
  );
  return data.data;
};

export const updateVoucher = async (
  id: string,
  payload: UpdateVoucherData,
): Promise<VoucherDetail> => {
  const { data } = await axiosClient.patch<SuccessResponse<VoucherDetail>>(
    `/admin/vouchers/${id}`,
    payload,
  );
  return data.data;
};

export const deleteVoucher = async (
  id: string,
): Promise<{ message: string }> => {
  const { data } = await axiosClient.delete<
    SuccessResponse<{ message: string }>
  >(`/admin/vouchers/${id}`);
  return data.data;
};
