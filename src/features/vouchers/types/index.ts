export type VoucherType = 'FIXED' | 'PERCENTAGE';

export type VoucherListItem = {
  id: string;
  type: VoucherType;
  code: string;
  value: string;
  minOrderValue: string;
  maxDiscountAmount: string;
  maxUsed: number;
  usedCount: number;
  oncePerCustomer: boolean;
  isActive: boolean;
  startAt: string;
  endAt: string;
  createdAt: string;
  updatedAt: string;
};

export type VoucherUsageItem = {
  id: string;
  email: string;
  createdAt: string;
  order: {
    id: string;
    code: string;
    total: number;
  };
};

export type VoucherDetail = VoucherListItem & {
  _count: { usages: number };
  usages: VoucherUsageItem[];
};

export type CreateVoucherData = {
  type: VoucherType;
  code: string;
  value: number;
  minOrderValue: number;
  maxDiscountAmount: number;
  maxUsed: number;
  oncePerCustomer?: boolean;
  isActive?: boolean;
  startAt: string;
  endAt: string;
};

export type UpdateVoucherData = Partial<CreateVoucherData>;

export type VoucherQuery = {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  status?: 'active' | 'inactive' | 'expired';
};
