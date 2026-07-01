import type { VoucherListItem } from '@/features/vouchers/types';
import type { StatusConfig } from './types';

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value);
}

export function formatCompactCurrency(value: number) {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}K`;
  return value.toLocaleString('vi-VN');
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function formatShortDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

export function getApiErrorMessage(
  error: unknown,
  fallback = 'Something went wrong',
): string {
  const err = error as { response?: { data?: { message?: string } } };
  return err?.response?.data?.message || fallback;
}

export function getVoucherStatus(voucher: VoucherListItem): StatusConfig {
  const now = new Date();
  const start = new Date(voucher.startAt);
  const end = new Date(voucher.endAt);

  if (!voucher.isActive) return { label: 'Inactive', color: 'default' };
  if (now > end) return { label: 'Expired', color: 'red' };
  if (now < start) return { label: 'Scheduled', color: 'blue' };
  if (voucher.usedCount >= voucher.maxUsed)
    return { label: 'Exhausted', color: 'orange' };
  return { label: 'Active', color: 'green' };
}
