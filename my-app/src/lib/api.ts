import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle error responses
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Product API
export const productAPI = {
  getAll: async () => {
    try {
      console.log('Fetching products from:', API_BASE_URL + '/products');
      const response = await apiClient.get('/products');
      console.log('Products fetched successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  },
  getByCategory: async (category: string) => {
    const response = await apiClient.get(`/products/category/${category}`);
    return response.data;
  },
  createProduct: async (data: any) => {
    const response = await apiClient.post('/products', data);
    return response.data;
  },
  updateProduct: async (id: string, data: any) => {
    const response = await apiClient.put(`/products/${id}`, data);
    return response.data;
  },
  deleteProduct: async (id: string) => {
    const response = await apiClient.delete(`/products/${id}`);
    return response.data;
  },
};

// User API
export const userAPI = {
  register: async (data: any) => {
    const response = await apiClient.post('/users/register', data);
    return response.data;
  },
  login: async (data: any) => {
    const response = await apiClient.post('/users/login', data);
    return response.data;
  },
  getProfile: async () => {
    const response = await apiClient.get('/users/profile');
    return response.data;
  },
};

// Order API
export const orderAPI = {
  createOrder: async (data: any) => {
    const response = await apiClient.post('/orders', data);
    return response.data;
  },
  getAllOrders: async () => {
    const response = await apiClient.get('/orders');
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/orders/${id}`);
    return response.data;
  },
  updateStatus: async (id: string, status: string) => {
    const response = await apiClient.put(`/orders/${id}/status`, { status });
    return response.data;
  },
  getUserOrders: async () => {
    const response = await apiClient.get('/orders');
    return response.data;
  },
};

export default {
  productAPI,
  userAPI,
  orderAPI,
};
