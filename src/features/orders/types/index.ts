export type {
  OrderStatus,
  PaymentStatus,
  PaymentMethod,
  PaginatedResponse,
} from '@/lib/types';

export type OrderListItem = {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: import('@/lib/types').OrderStatus;
  paymentStatus: import('@/lib/types').PaymentStatus;
  paymentMethod: import('@/lib/types').PaymentMethod;
  createdAt: string;
  user: { id: string; name: string; email: string } | null;
  _count: { items: number };
};

export type OrderItem = {
  id: string;
  sku: string | null;
  name: string | null;
  thumbnail: string | null;
  optionValues: Record<string, string> | null;
  price: number;
  quantity: number;
  variant: {
    id: string;
    product: { id: string; handle: string };
  } | null;
};

export type OrderDetail = {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string;
  address: {
    city: string;
    district: string;
    ward: string;
    line: string;
  };
  note: string | null;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: import('@/lib/types').OrderStatus;
  paymentStatus: import('@/lib/types').PaymentStatus;
  paymentMethod: import('@/lib/types').PaymentMethod;
  createdAt: string;
  updatedAt: string;
  user: { id: string; name: string; email: string; phone: string } | null;
  items: OrderItem[];
  voucherUsage: {
    voucher: { id: string; code: string; type: string; value: number };
  } | null;
};

export type OrderQuery = {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  status?: import('@/lib/types').OrderStatus;
  paymentStatus?: import('@/lib/types').PaymentStatus;
  from?: string;
  to?: string;
};

export type UpdateOrderData = {
  status?: import('@/lib/types').OrderStatus;
  paymentStatus?: import('@/lib/types').PaymentStatus;
};
