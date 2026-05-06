import api from './axios';
import { User, Product, Order } from '../types';

// ─── AUTH ───────────────────────────────────────────────
export const authApi = {
  register: async (data: { name: string; email: string; password: string; phone?: string }) => {
    const res = await api.post('/auth/register', data);
    return res.data;
  },
  login: async (data: { email: string; password: string }) => {
    const res = await api.post('/auth/login', data);
    if (res.data.data?.accessToken) {
      localStorage.setItem('accessToken', res.data.data.accessToken);
    }
    return res.data;
  },
  logout: async () => {
    await api.post('/auth/logout');
    localStorage.removeItem('accessToken');
  },
  getMe: async (): Promise<User> => {
    const res = await api.get('/auth/me');
    return res.data.data;
  },
  updateProfile: async (data: { name: string; phone?: string }) => {
    const res = await api.put('/auth/profile', data);
    return res.data;
  },
};

// ─── PRODUCTS ───────────────────────────────────────────
export const productApi = {
  getAll: async (params?: { category?: string; search?: string; page?: number; limit?: number }) => {
    const res = await api.get('/products', { params });
    return res.data.data;
  },
  getBySlug: async (slug: string): Promise<Product> => {
    const res = await api.get(`/products/${slug}`);
    return res.data.data;
  },
  // Admin
  adminGetAll: async (): Promise<Product[]> => {
    const res = await api.get('/admin/products');
    return res.data.data;
  },
  create: async (data: FormData) => {
    const res = await api.post('/admin/products', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
  update: async (id: string, data: FormData) => {
    const res = await api.put(`/admin/products/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
  delete: async (id: string) => {
    const res = await api.delete(`/admin/products/${id}`);
    return res.data;
  },
};

// ─── ORDERS ─────────────────────────────────────────────
export const orderApi = {
  create: async (data: {
    items: { productId: string; quantity: number; price: number; customNotes?: string }[];
    notes?: string;
    address?: string;
  }) => {
    const res = await api.post('/orders', data);
    return res.data.data as Order;
  },
  getMyOrders: async (): Promise<Order[]> => {
    const res = await api.get('/orders');
    return res.data.data;
  },
  getById: async (id: string): Promise<Order> => {
    const res = await api.get(`/orders/${id}`);
    return res.data.data;
  },
  // Admin
  adminGetAll: async (params?: { status?: string; page?: number }) => {
    const res = await api.get('/admin/orders', { params });
    return res.data.data;
  },
  updateStatus: async (id: string, status: string) => {
    const res = await api.put(`/admin/orders/${id}/status`, { status });
    return res.data;
  },
};

// ─── PAYMENT ────────────────────────────────────────────
export const paymentApi = {
  createSnapToken: async (orderId: string) => {
    const res = await api.post('/payment/create', { orderId });
    return res.data.data as { snapToken: string; paymentUrl: string };
  },
  getStatus: async (orderId: string) => {
    const res = await api.get(`/payment/${orderId}`);
    return res.data.data;
  },
};

// ─── ADMIN ──────────────────────────────────────────────
export const adminApi = {
  getDashboard: async () => {
    const res = await api.get('/admin/dashboard');
    return res.data.data;
  },
  getUsers: async (params?: { page?: number; search?: string }) => {
    const res = await api.get('/admin/users', { params });
    return res.data.data;
  },
};
