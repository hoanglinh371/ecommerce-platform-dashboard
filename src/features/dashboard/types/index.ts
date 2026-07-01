import type { OrderStatus, PaymentStatus } from '@/lib/types';

export type { OrderStatus };

export type DashboardOverview = {
  totalProducts: number;
  publishedProducts: number;
  totalOrders: number;
  monthlyOrders: number;
  totalCustomers: number;
  totalRevenue: number;
  monthlyRevenue: number;
};

export type OrderByStatus = {
  status: OrderStatus;
  count: number;
};

export type RecentOrder = {
  id: string;
  code: string;
  name: string;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type LowStockVariant = {
  id: string;
  sku: string | null;
  stock: number;
  product: { id: string; name: string; handle: string };
};

export type DashboardStats = {
  overview: DashboardOverview;
  ordersByStatus: OrderByStatus[];
  recentOrders: RecentOrder[];
  lowStockVariants: LowStockVariant[];
};
