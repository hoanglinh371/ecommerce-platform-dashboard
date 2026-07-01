import { axiosClient } from '@/lib/axios-client';
import type {
  PaginatedResponse,
  PaginationQuery,
  SuccessResponse,
} from '@/lib/types';
import type {
  CategoryListItem,
  CategoryDetail,
  CreateCategoryData,
  UpdateCategoryData,
} from '../types';

export const getCategories = async (
  query: PaginationQuery,
): Promise<PaginatedResponse<CategoryListItem>> => {
  const { data } = await axiosClient.get('/admin/categories', {
    params: query,
  });
  return data;
};

export const getCategory = async (id: string): Promise<CategoryDetail> => {
  const { data } = await axiosClient.get<SuccessResponse<CategoryDetail>>(
    `/admin/categories/${id}`,
  );
  return data.data;
};

export const createCategory = async (
  payload: CreateCategoryData,
): Promise<CategoryDetail> => {
  const { data } = await axiosClient.post<SuccessResponse<CategoryDetail>>(
    '/admin/categories',
    payload,
  );
  return data.data;
};

export const updateCategory = async (
  id: string,
  payload: UpdateCategoryData,
): Promise<CategoryDetail> => {
  const { data } = await axiosClient.patch<SuccessResponse<CategoryDetail>>(
    `/admin/categories/${id}`,
    payload,
  );
  return data.data;
};

export const deleteCategory = async (
  id: string,
): Promise<{ message: string }> => {
  const { data } = await axiosClient.delete<
    SuccessResponse<{ message: string }>
  >(`/admin/categories/${id}`);
  return data.data;
};
