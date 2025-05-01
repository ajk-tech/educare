import { create } from 'zustand';

interface AuthState {
  userId: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  partOf: string | null;
  role: string | null;
  setAuth: (auth: { 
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

  setAuth: ({ userId, accessToken, refreshToken, partOf, role }) => {
    // Update localStorage
    localStorage.setItem('userId', userId);
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('userPartOf', partOf);
    localStorage.setItem('role', role);
    
    // Return new state
    set({ userId, accessToken, refreshToken, partOf, role });
  },

  clearAuth: () => {
    // Clear localStorage
    localStorage.removeItem('userId');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userPartOf');
    localStorage.removeItem('role');
    
    // Clear state
    set({ 
      userId: null, 
      accessToken: null, 
      refreshToken: null, 
      partOf: null, 
      role: null 
    });
  }
}));
