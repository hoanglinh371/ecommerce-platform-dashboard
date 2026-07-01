import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getVouchers,
  getVoucher,
  createVoucher,
  updateVoucher,
  deleteVoucher,
} from '../api';
import type {
  CreateVoucherData,
  UpdateVoucherData,
  VoucherQuery,
} from '../types';
import { useNotification } from '@/contexts/message.context';
import { getApiErrorMessage } from '@/lib/utils';
import { QUERY_KEYS } from '@/lib/constants';

export function useVouchers(query: VoucherQuery = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.VOUCHERS, query],
    queryFn: () => getVouchers(query),
  });
}

export function useVoucher(id: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.VOUCHERS, id],
    queryFn: () => getVoucher(id!),
    enabled: !!id,
  });
}

export function useCreateVoucher() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: (data: CreateVoucherData) => createVoucher(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.VOUCHERS] });
      notification.success({ message: 'Voucher created successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to create voucher'),
      });
    },
  });
}

export function useUpdateVoucher() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateVoucherData }) =>
      updateVoucher(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.VOUCHERS] });
      notification.success({ message: 'Voucher updated successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to update voucher'),
      });
    },
  });
}

export function useDeleteVoucher() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: (id: string) => deleteVoucher(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.VOUCHERS] });
      notification.success({ message: 'Voucher deleted successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to delete voucher'),
      });
    },
  });
}
