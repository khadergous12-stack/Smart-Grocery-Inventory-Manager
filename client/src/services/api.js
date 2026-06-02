// services/api.js — central axios instance + API helper functions

import axios from 'axios';

// In dev, Vite proxies /api -> http://localhost:5000 (see vite.config.js)
const api = axios.create({ baseURL: '/api' });

// Attach the JWT token (if any) to every request
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem('user');
  if (stored) {
    const { token } = JSON.parse(stored);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---------- Auth ----------
export const registerApi = (data) => api.post('/auth/register', data);
export const loginApi = (data) => api.post('/auth/login', data);

// ---------- Grocery items ----------
export const getItemsApi = (params) => api.get('/grocery', { params });
export const createItemApi = (data) => api.post('/grocery', data);
export const getItemApi = (id) => api.get(`/grocery/${id}`);
export const updateItemApi = (id, data) => api.put(`/grocery/${id}`, data);
export const deleteItemApi = (id) => api.delete(`/grocery/${id}`);

// ---------- Inventory ----------
export const changeQtyApi = (id, change) =>
  api.patch(`/inventory/${id}/quantity`, { change });
export const getLowStockApi = () => api.get('/inventory/low-stock');
export const getExpiringApi = (days = 7) =>
  api.get('/inventory/expiry', { params: { days } });
export const getShoppingListApi = () => api.get('/inventory/shopping-list');

// ---------- Dashboard ----------
export const getSummaryApi = () => api.get('/dashboard/summary');

export default api;
