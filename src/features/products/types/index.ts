import type { PaginatedResponse } from '@/lib/types';

export type { PaginatedResponse };

export type ProductStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type ProductListItem = {
  id: string;
  name: string;
  handle: string;
  thumbnail: string | null;
  basePrice: number;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
  collection: { id: string; name: string } | null;
  categories: { id: string; name: string }[];
  _count: { variants: number; reviews: number };
};

export type ProductOptionValue = {
  id: string;
  value: string;
};

export type ProductOption = {
  id: string;
  name: string;
  values: ProductOptionValue[];
};

export type ProductVariant = {
  id: string;
  sku: string | null;
  price: number;
  stock: number;
  optionValues: {
    id: string;
    value: string;
    option: { id: string; name: string };
  }[];
};

export type ProductImage = {
  id: string;
  url: string;
  alt: string | null;
  position: number;
};

export type ProductDetail = {
  id: string;
  name: string;
  handle: string;
  description: string | null;
  thumbnail: string | null;
  basePrice: number;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
  collection: { id: string; name: string; handle: string } | null;
  categories: { id: string; name: string; handle: string }[];
  tags: { id: string; value: string }[];
  options: ProductOption[];
  variants: ProductVariant[];
  images: ProductImage[];
  _count: { reviews: number };
};

export type ProductQuery = {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  status?: ProductStatus;
  categoryId?: string;
  collectionId?: string;
};

export type CreateProductData = {
  name: string;
  handle: string;
  description?: string;
  thumbnail?: string;
  basePrice: number;
  status?: ProductStatus;
  collectionId?: string;
  categoryIds?: string[];
  tags?: string[];
  options?: { name: string; values: { value: string }[] }[];
  variants?: {
    sku?: string;
    price: number;
    stock: number;
    optionValues?: string[];
  }[];
  images?: { url: string; alt?: string; position?: number }[];
};

export type UpdateProductData = Partial<CreateProductData>;

export type SelectOption = {
  id: string;
  name: string;
};
