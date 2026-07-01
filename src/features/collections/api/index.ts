import { axiosClient } from '@/lib/axios-client';
import type {
  PaginatedResponse,
  PaginationQuery,
  SuccessResponse,
} from '@/lib/types';
import type {
  CollectionListItem,
  CollectionDetail,
  CreateCollectionData,
  UpdateCollectionData,
} from '../types';

export const getCollections = async (
  query: PaginationQuery,
): Promise<PaginatedResponse<CollectionListItem>> => {
  const { data } = await axiosClient.get('/admin/collections', {
    params: query,
  });
  return data;
};

export const getCollection = async (id: string): Promise<CollectionDetail> => {
  const { data } = await axiosClient.get<SuccessResponse<CollectionDetail>>(
    `/admin/collections/${id}`,
  );
  return data.data;
};

export const createCollection = async (
  payload: CreateCollectionData,
): Promise<CollectionDetail> => {
  const { data } = await axiosClient.post<SuccessResponse<CollectionDetail>>(
    '/admin/collections',
    payload,
  );
  return data.data;
};

export const updateCollection = async (
  id: string,
  payload: UpdateCollectionData,
): Promise<CollectionDetail> => {
  const { data } = await axiosClient.patch<SuccessResponse<CollectionDetail>>(
    `/admin/collections/${id}`,
    payload,
  );
  return data.data;
};

export const deleteCollection = async (
  id: string,
): Promise<{ message: string }> => {
  const { data } = await axiosClient.delete<
    SuccessResponse<{ message: string }>
  >(`/admin/collections/${id}`);
  return data.data;
};
