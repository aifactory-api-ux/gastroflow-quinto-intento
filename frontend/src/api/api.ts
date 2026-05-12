import axios from 'axios';
import {
  MenuCategory,
  MenuProduct,
  MenuResponse,
  MenuCategoryCreate,
  MenuProductCreate,
  MenuCategoryUpdate,
  MenuProductUpdate,
} from '../types/menu';
import { AuthRequest, AuthResponse } from '../types/auth';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:23001';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getMenu = async (): Promise<MenuResponse> => {
  const response = await api.get<MenuResponse>('/api/menu');
  return response.data;
};

export const createCategory = async (data: MenuCategoryCreate): Promise<MenuCategory> => {
  const response = await api.post<MenuCategory>('/api/categories', data);
  return response.data;
};

export const updateCategory = async (id: number, data: MenuCategoryUpdate): Promise<MenuCategory> => {
  const response = await api.patch<MenuCategory>(`/api/categories/${id}`, data);
  return response.data;
};

export const deleteCategory = async (id: number): Promise<void> => {
  await api.delete(`/api/categories/${id}`);
};

export const createProduct = async (data: MenuProductCreate): Promise<MenuProduct> => {
  const response = await api.post<MenuProduct>('/api/products', data);
  return response.data;
};

export const updateProduct = async (id: number, data: MenuProductUpdate): Promise<MenuProduct> => {
  const response = await api.patch<MenuProduct>(`/api/products/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id: number): Promise<void> => {
  await api.delete(`/api/products/${id}`);
};

export const uploadProductImage = async (productId: number, file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('image', file);
  const response = await api.post<{ image_url: string }>(
    `/api/products/${productId}/image`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data.image_url;
};

export const deleteProductImage = async (productId: number): Promise<void> => {
  await api.delete(`/api/products/${productId}/image`);
};

export const login = async (data: AuthRequest): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>('/api/auth/login', data);
  return response.data;
};