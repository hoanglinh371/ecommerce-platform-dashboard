import { axiosClient } from '@/lib/axios-client';
import type { SuccessResponse } from '@/lib/types';
import type {
  CreateProductData,
  PaginatedResponse,
  ProductDetail,
  ProductListItem,
  ProductQuery,
  SelectOption,
  UpdateProductData,
} from '../types';

export const getProducts = async (
  query: ProductQuery,
): Promise<PaginatedResponse<ProductListItem>> => {
  const { data } = await axiosClient.get('/admin/products', { params: query });
  return data;
};

export const getProduct = async (id: string): Promise<ProductDetail> => {
  const { data } = await axiosClient.get<SuccessResponse<ProductDetail>>(
    `/admin/products/${id}`,
  );
  return data.data;
};

export const createProduct = async (
  payload: CreateProductData,
): Promise<ProductDetail> => {
  const { data } = await axiosClient.post<SuccessResponse<ProductDetail>>(
    '/admin/products',
    payload,
  );
  return data.data;
};

export const updateProduct = async (
  id: string,
  payload: UpdateProductData,
): Promise<ProductDetail> => {
  const { data } = await axiosClient.patch<SuccessResponse<ProductDetail>>(
    `/admin/products/${id}`,
    payload,
  );
  return data.data;
};

export const deleteProduct = async (
  id: string,
): Promise<{ message: string }> => {
  const { data } = await axiosClient.delete<
    SuccessResponse<{ message: string }>
  >(`/admin/products/${id}`);
  return data.data;
};

// For select dropdowns
export const getCategories = async (): Promise<SelectOption[]> => {
  const { data } = await axiosClient.get<SuccessResponse<SelectOption[]>>(
    '/admin/categories',
    {
      params: { pageSize: 100 },
    },
  );
  return data.data;
};

export const getCollections = async (): Promise<SelectOption[]> => {
  const { data } = await axiosClient.get<SuccessResponse<SelectOption[]>>(
    '/admin/collections',
    {
      params: { pageSize: 100 },
    },
  );
  return data.data;
};
