import axios, { AxiosInstance } from 'axios';
import { ApiResponse } from '../types';

class ApiService {
  private instance: AxiosInstance;
  
  constructor(baseURL: string) {
    this.instance = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
    
    // Response interceptor
    this.instance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Clear auth info
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }
  
  get<T>(url: string, params?: any): Promise<ApiResponse<T>> {
    return this.instance.get(url, { params }).then(response => response.data);
  }
  
  post<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    return this.instance.post(url, data).then(response => response.data);
  }
  
  put<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    return this.instance.put(url, data).then(response => response.data);
  }
  
  delete<T>(url: string): Promise<ApiResponse<T>> {
    return this.instance.delete(url).then(response => response.data);
  }
}

export default new ApiService('/api/v1');