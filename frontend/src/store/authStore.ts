import { create } from 'zustand';

interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'citizen' | 'admin';
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User | null, accessToken: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,

  setAuth: (user, accessToken) => {
    localStorage.setItem('sarkar_setu_access_token', accessToken);
    set({ user, accessToken, isAuthenticated: true });
  },

  clearAuth: () => {
    localStorage.removeItem('sarkar_setu_access_token');
    set({ user: null, accessToken: null, isAuthenticated: false });
  },
}));