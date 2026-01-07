import axios from 'axios';

const API_BASE_URL = 'https://angular-net-backend.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Auth
export const login = (credentials) => api.post('/api/auth/login', credentials);
export const register = (userData) => api.post('/api/auth/register', userData);

// Settings & Users
export const getSettings = () => api.get('/api/settings');
export const saveSettings = (settingsData) => api.post('/api/settings', settingsData);
export const getUsers = () => api.get('/api/users');

// Products
export const getProducts = () => api.get('/api/products');
export const addProduct = (data) => api.post('/api/products', data);
export const updateProduct = (id, data) => api.put(`/api/products/${id}`, { ...data, id: id }); // KÜÇÜK 'id'
export const deleteProduct = (id) => api.delete(`/api/products/${id}`);

// Customers
export const getCustomers = () => api.get('/api/customers');
export const addCustomer = (data) => api.post('/api/customers', data);
export const updateCustomer = (id, data) => api.put(`/api/customers/${id}`, { ...data, id: id });
export const deleteCustomer = (id) => api.delete(`/api/customers/${id}`);

// Orders
export const getOrders = () => api.get('/api/orders');
export const addOrder = (data) => api.post('/api/orders', data);
export const deleteOrder = (id) => api.delete(`/api/orders/${id}`);
export const updateOrder = (id, data) => api.put(`/api/orders/${id}`, data);

export default api;