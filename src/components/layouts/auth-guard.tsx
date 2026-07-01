import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '@/store/use-auth-store';
import { getProfileApi } from '@/features/auth/api';
import PageLoading from '@/components/ui/page-loading';

export default function AuthGuard() {
  const { isAuthenticated, login, logout } = useAuthStore();
  const [isChecking, setIsChecking] = useState(!isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) return;

    const accessToken = localStorage.getItem('accessToken');

    if (!accessToken) {
      setIsChecking(false);
      return;
    }

    getProfileApi()
      .then((user) => {
        login({ user, isAuthenticated: true });
      })
      .catch(() => {
        logout();
      })
      .finally(() => {
        setIsChecking(false);
      });
  }, [isAuthenticated, login, logout]);

  if (isChecking) {
    return <PageLoading />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
