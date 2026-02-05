import api from './api';
import { Config, CreateConfigData, UpdateConfigData, PaginatedResult, ApiResponse } from '../types';

export const configService = {
  async getConfigs(params: {
    search?: string;
    category?: string;
    fileType?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    tags?: string[];
    userId?: string;
  }) {
    return api.get<ApiResponse<PaginatedResult<Config>>>('/configs', params);
  },
  
  async getConfig(id: string) {
    return api.get<ApiResponse<Config>>(`/configs/${id}`);
  },
  
  async createConfig(configData: CreateConfigData) {
    return api.post<ApiResponse<Config>>('/configs', configData);
  },
  
  async updateConfig(id: string, configData: UpdateConfigData) {
    return api.put<ApiResponse<Config>>(`/configs/${id}`, configData);
  },
  
  async deleteConfig(id: string) {
    return api.delete<ApiResponse<null>>(`/configs/${id}`);
  },
  
  async downloadConfig(id: string) {
    return api.get(`/configs/${id}/download`, { responseType: 'blob' });
  },
  
  async likeConfig(id: string) {
    return api.post<ApiResponse<{ configId: string; liked: boolean; newLikeCount: number }>>(`/configs/${id}/like`);
  },
  
  async unlikeConfig(id: string) {
    return api.delete<ApiResponse<{ configId: string; liked: boolean; newLikeCount: number }>>(`/configs/${id}/like`);
  }
};