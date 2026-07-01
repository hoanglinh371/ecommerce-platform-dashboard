import {
  createProduct,
  deleteProduct,
  getCategories,
  getCollections,
  getProduct,
  getProducts,
  updateProduct,
} from '@/features/products/api';
import type {
  ProductQuery,
  UpdateProductData,
} from '@/features/products/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNotification } from '@/contexts/message.context';
import { getApiErrorMessage } from '@/lib/utils';
import { QUERY_KEYS } from '@/lib/constants';

export function useProducts(query: ProductQuery) {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, query],
    queryFn: () => getProducts(query),
  });
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, id],
    queryFn: () => getProduct(id!),
    enabled: !!id,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
      notification.success({ message: 'Product created successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to create product'),
      });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProductData }) =>
      updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
      notification.success({ message: 'Product updated successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to update product'),
      });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
      notification.success({ message: 'Product deleted successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to delete product'),
      });
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES],
    queryFn: getCategories,
  });
}

export function useCollections() {
  return useQuery({
    queryKey: [QUERY_KEYS.COLLECTIONS],
    queryFn: getCollections,
  });
}
