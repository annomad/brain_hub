import { create } from 'zustand';
import { Config, CreateConfigData, UpdateConfigData, PaginatedResult } from '../types';
import { configService } from '../services/configService';

interface ConfigState {
  configs: Config[];
  currentConfig: Config | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  
  fetchConfigs: (params: {
    search?: string;
    category?: string;
    fileType?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    tags?: string[];
    userId?: string;
  }) => Promise<void>;
  fetchConfig: (id: string) => Promise<void>;
  createConfig: (configData: CreateConfigData) => Promise<Config>;
  updateConfig: (id: string, configData: UpdateConfigData) => Promise<Config>;
  deleteConfig: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useConfigStore = create<ConfigState>((set, get) => ({
  configs: [],
  currentConfig: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 1
  },
  
  fetchConfigs: async (params) => {
    set({ loading: true, error: null });
    try {
      const response = await configService.getConfigs(params);
      if (response.success && response.data) {
        set({
          configs: response.data.items,
          pagination: response.data.pagination,
        });
      } else {
        throw new Error(response.message || 'Failed to fetch configs');
      }
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch configs' });
    }
    set({ loading: false });
  },
  
  fetchConfig: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await configService.getConfig(id);
      if (response.success && response.data) {
        set({ currentConfig: response.data });
      } else {
        throw new Error(response.message || 'Failed to fetch config');
      }
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch config' });
    }
    set({ loading: false });
  },
  
  createConfig: async (configData) => {
    set({ loading: true, error: null });
    try {
      const response = await configService.createConfig(configData);
      if (response.success && response.data) {
        const newConfig = response.data;
        set((state) => ({
          configs: [newConfig, ...state.configs],
          currentConfig: newConfig
        }));
        return newConfig;
      } else {
        throw new Error(response.message || 'Failed to create config');
      }
    } catch (error: any) {
      set({ error: error.message || 'Failed to create config' });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  updateConfig: async (id, configData) => {
    set({ loading: true, error: null });
    try {
      const response = await configService.updateConfig(id, configData);
      if (response.success && response.data) {
        const updatedConfig = response.data;
        set((state) => ({
          configs: state.configs.map(config => 
            config.id === id ? updatedConfig : config
          ),
          currentConfig: updatedConfig
        }));
        return updatedConfig;
      } else {
        throw new Error(response.message || 'Failed to update config');
      }
    } catch (error: any) {
      set({ error: error.message || 'Failed to update config' });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  deleteConfig: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await configService.deleteConfig(id);
      if (response.success) {
        set((state) => ({
          configs: state.configs.filter(config => config.id !== id),
          currentConfig: state.currentConfig?.id === id ? null : state.currentConfig
        }));
      } else {
        throw new Error(response.message || 'Failed to delete config');
      }
    } catch (error: any) {
      set({ error: error.message || 'Failed to delete config' });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  
  clearError: () => set({ error: null })
}));