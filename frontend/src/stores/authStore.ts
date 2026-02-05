import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';
import { userService } from '../services/userService';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  
  login: (credentials: { email: string; password: string }) => Promise<void>;
  register: (userData: { username: string; email: string; password: string; displayName?: string }) => Promise<void>;
  logout: () => void;
  fetchCurrentUser: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
      
      login: async (credentials) => {
        set({ loading: true, error: null });
        try {
          const response = await userService.login(credentials);
          if (response.success && response.data) {
            const { user, token } = response.data;
            set({ user, token, isAuthenticated: true });
            localStorage.setItem('token', token);
          } else {
            throw new Error(response.message || 'Login failed');
          }
        } catch (error: any) {
          set({ error: error.message || 'Login failed', loading: false });
          throw error;
        }
        set({ loading: false });
      },
      
      register: async (userData) => {
        set({ loading: true, error: null });
        try {
          const response = await userService.register(userData);
          if (response.success && response.data) {
            const { user, token } = response.data;
            set({ user, token, isAuthenticated: true });
            localStorage.setItem('token', token);
          } else {
            throw new Error(response.message || 'Registration failed');
          }
        } catch (error: any) {
          set({ error: error.message || 'Registration failed', loading: false });
          throw error;
        }
        set({ loading: false });
      },
      
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
        localStorage.removeItem('token');
      },
      
      fetchCurrentUser: async () => {
        const token = localStorage.getItem('token');
        if (!token) return;
        
        set({ loading: true });
        try {
          const response = await userService.getCurrentUser();
          if (response.success && response.data) {
            set({ user: response.data, token, isAuthenticated: true });
          } else {
            get().logout();
          }
        } catch (error) {
          get().logout();
        }
        set({ loading: false });
      },
      
      clearError: () => set({ error: null })
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token })
    }
  )
);