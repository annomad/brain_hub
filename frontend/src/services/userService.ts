import api from './api';
import { User, ApiResponse } from '../types';

export const userService = {
  async login(credentials: { email: string; password: string }) {
    return api.post<ApiResponse<{ user: User; token: string; refreshToken: string }>>('/auth/login', credentials);
  },
  
  async register(userData: { username: string; email: string; password: string; displayName?: string }) {
    return api.post<ApiResponse<{ user: User; token: string; refreshToken: string }>>('/auth/register', userData);
  },
  
  async getCurrentUser() {
    return api.get<ApiResponse<User>>('/auth/me');
  },
  
  async getUserProfile(userId: string) {
    return api.get<ApiResponse<User>>(`/users/${userId}`);
  },
  
  async updateUserProfile(profileData: Partial<User>) {
    return api.put<ApiResponse<User>>('/users/profile', profileData);
  }
};