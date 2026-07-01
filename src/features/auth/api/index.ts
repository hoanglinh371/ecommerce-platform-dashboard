import { axiosClient } from '@/lib/axios-client';
import type { SuccessResponse } from '@/lib/types';

export type LoginCredentials = {
  email: string;
  password: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  role: 'ADMIN' | 'CUSTOMER';
};

export type AuthResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

export const loginApi = async (
  credentials: LoginCredentials,
): Promise<AuthResponse> => {
  const { data } = await axiosClient.post<SuccessResponse<AuthResponse>>(
    '/auth/login',
    credentials,
  );
  return data.data;
};

export const getProfileApi = async (): Promise<User> => {
  const { data } =
    await axiosClient.get<SuccessResponse<User>>('/auth/profile');
  return data.data;
};
