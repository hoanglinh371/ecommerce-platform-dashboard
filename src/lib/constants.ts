import type { OrderStatus, PaymentMethod, PaymentStatus, StatusConfig } from './types';

export const orderStatusConfig: Record<OrderStatus, StatusConfig> = {
  PENDING: { color: 'default', label: 'Pending' },
  CONFIRMED: { color: 'blue', label: 'Confirmed' },
  SHIPPING: { color: 'geekblue', label: 'Shipping' },
  COMPLETED: { color: 'green', label: 'Completed' },
  CANCELED: { color: 'red', label: 'Canceled' },
};

export const paymentStatusConfig: Record<PaymentStatus, StatusConfig> = {
  PENDING: { color: 'orange', label: 'Pending' },
  PAID: { color: 'green', label: 'Paid' },
};

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  COD: 'Cash on Delivery',
  BANK_TRANSFER: 'Bank Transfer',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  PENDING: '#8b8b8b',
  CONFIRMED: '#3b82f6',
  SHIPPING: '#6366f1',
  COMPLETED: '#10b981',
  CANCELED: '#ef4444',
};

// ── Query Keys ──
export const QUERY_KEYS = {
  PRODUCTS: 'products',
  CATEGORIES: 'categories',
  COLLECTIONS: 'collections',
  ORDERS: 'orders',
  CUSTOMERS: 'customers',
  VOUCHERS: 'vouchers',
  DASHBOARD_STATS: 'dashboard-stats',
} as const;
