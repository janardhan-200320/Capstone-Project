import { create } from 'zustand';
import { AuthUser } from '../types/auth.types';

interface AuthState {
  user: AuthUser | null;
  role: AuthUser['role'] | null;
  accessToken: string | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  setAuth: (user: AuthUser, accessToken: string) => void;
  clearAuth: () => void;
  setAccessToken: (token: string) => void;
}

export const useAuthStore = create<AuthState & AuthActions>((set) => ({
  user: null,
  role: null,
  accessToken: null,
  isAuthenticated: false,

  setAuth: (user, accessToken) =>
    set({
      user,
      role: user.role,
      accessToken,
      isAuthenticated: true,
    }),

  clearAuth: () =>
    set({
      user: null,
      role: null,
      accessToken: null,
      isAuthenticated: false,
    }),

  setAccessToken: (token) => set({ accessToken: token }),
}));
