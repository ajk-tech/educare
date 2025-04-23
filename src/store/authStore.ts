import { create } from 'zustand';

interface AuthState {
  userId: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  partOf: string | null;
  role: string | null;
  setAccessToken: (token: string) => void;
  setRefreshToken: (token: string) => void;
  setRole: (role: string) => void;
  setAuth: (data: {
    userId: string;
    accessToken: string;
    refreshToken: string;
    partOf: string;
    role: string;
  }) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  userId: localStorage.getItem('userId'),
  accessToken: localStorage.getItem('accessToken'),
  refreshToken: localStorage.getItem('refreshToken'),
  partOf: localStorage.getItem('userPartOf'),
  role: localStorage.getItem('role'),

  setAccessToken: (token) => set({ accessToken: token }),
  setRefreshToken: (token) => set({ refreshToken: token }),
  setRole: (role) => set({ role }),

  setAuth: ({ userId, accessToken, refreshToken, partOf, role }) =>
    set({ userId, accessToken, refreshToken, partOf, role }),

  clearAuth: () =>
    set({
      userId: null,
      accessToken: null,
      refreshToken: null,
      partOf: null,
      role: null,
    }),
}));
