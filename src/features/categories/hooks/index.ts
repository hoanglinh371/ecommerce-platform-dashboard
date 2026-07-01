import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../api';
import type { CreateCategoryData, UpdateCategoryData } from '../types';
import { useNotification } from '@/contexts/message.context';
import { getApiErrorMessage } from '@/lib/utils';
import { QUERY_KEYS } from '@/lib/constants';

export function useCategories(
  query: { page?: number; pageSize?: number } = {},
) {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, query],
    queryFn: () => getCategories(query),
  });
}

export function useCategory(id: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, id],
    queryFn: () => getCategory(id!),
    enabled: !!id,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: (data: CreateCategoryData) => createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
      notification.success({ message: 'Category created successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to create category'),
      });
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCategoryData }) =>
      updateCategory(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
      notification.success({ message: 'Category updated successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to update category'),
      });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: (id: string) => deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
      notification.success({ message: 'Category deleted successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to delete category'),
      });
    },
  });
}
