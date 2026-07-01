import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getCollections,
  getCollection,
  createCollection,
  updateCollection,
  deleteCollection,
} from '../api';
import type { CreateCollectionData, UpdateCollectionData } from '../types';
import { useNotification } from '@/contexts/message.context';
import { getApiErrorMessage } from '@/lib/utils';
import { QUERY_KEYS } from '@/lib/constants';

export function useCollections(
  query: { page?: number; pageSize?: number } = {},
) {
  return useQuery({
    queryKey: [QUERY_KEYS.COLLECTIONS, query],
    queryFn: () => getCollections(query),
  });
}

export function useCollection(id: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.COLLECTIONS, id],
    queryFn: () => getCollection(id!),
    enabled: !!id,
  });
}

export function useCreateCollection() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: (data: CreateCollectionData) => createCollection(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.COLLECTIONS] });
      notification.success({ message: 'Collection created successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to create collection'),
      });
    },
  });
}

export function useUpdateCollection() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCollectionData }) =>
      updateCollection(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.COLLECTIONS] });
      notification.success({ message: 'Collection updated successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to update collection'),
      });
    },
  });
}

export function useDeleteCollection() {
  const queryClient = useQueryClient();
  const notification = useNotification();

  return useMutation({
    mutationFn: (id: string) => deleteCollection(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.COLLECTIONS] });
      notification.success({ message: 'Collection deleted successfully' });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Failed to delete collection'),
      });
    },
  });
}
