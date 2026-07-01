import type { OrderStatus, PaymentStatus } from '@/lib/types';

export type { OrderStatus, PaymentStatus };

export type CustomerListItem = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  createdAt: string;
  _count: { orders: number };
};

export type CustomerAddress = {
  id: string;
  name: string;
  phone: string;
  city: string;
  district: string;
  ward: string;
  line: string;
  isDefault: boolean;
};

export type CustomerOrder = {
  id: string;
  code: string;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type CustomerDetail = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  createdAt: string;
  addresses: CustomerAddress[];
  orders: CustomerOrder[];
  _count: { orders: number; reviews: number };
};

export type CustomerQuery = {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
};
