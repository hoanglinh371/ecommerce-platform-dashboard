import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { loginApi, type LoginCredentials } from '../api';
import { useAuthStore } from '@/store/use-auth-store';
import { useNotification } from '@/contexts/message.context';
import { getApiErrorMessage } from '@/lib/utils';

export function useLogin() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const notification = useNotification();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => loginApi(credentials),
    onSuccess: (data) => {
      if (data.user.role !== 'ADMIN') {
        notification.error({
          message: 'Access denied. Admin privileges required.',
        });
        return;
      }
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      login({ user: data.user, isAuthenticated: true });
      notification.success({ message: 'Login successful' });
      navigate('/', { replace: true });
    },
    onError: (error) => {
      notification.error({
        message: getApiErrorMessage(error, 'Login failed. Please try again.'),
      });
    },
  });
}
