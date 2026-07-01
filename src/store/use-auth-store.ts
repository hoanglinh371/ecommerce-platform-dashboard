import type { User } from '@/features/auth/api';
import { create } from 'zustand';

type AuthStore = {
  user: User | undefined;
  isAuthenticated: boolean;
  login: ({
    user,
    isAuthenticated,
  }: {
    user: User | undefined;
    isAuthenticated: boolean;
  }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  user: undefined,
  isAuthenticated: false,

  login: ({ user, isAuthenticated }) => set({ user, isAuthenticated }),

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    set({ user: undefined, isAuthenticated: false });
  },
}));
