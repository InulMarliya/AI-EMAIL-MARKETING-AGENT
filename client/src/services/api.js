import axios from 'axios';

// In production (Vercel), VITE_API_URL is set to the Render backend URL.
// In development, Vite proxy forwards /api → localhost:5000.
const API_BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---------------------------------------------------------------------------
// Auth API
// ---------------------------------------------------------------------------

export const signup = async ({ name, email, password }) => {
  const response = await api.post('/auth/signup', { name, email, password });
  return response.data;
};

export const login = async ({ email, password }) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const getMe = async (token) => {
  const response = await api.get('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await api.post('/auth/forgot-password', { email });
  return response.data;
};

export const resetPassword = async ({ token, password }) => {
  const response = await api.post('/auth/reset-password', { token, password });
  return response.data;
};

// ---------------------------------------------------------------------------
// Email Campaign API
// ---------------------------------------------------------------------------

export const generateEmail = async (formData) => {
  const response = await api.post('/email/generate', {
    customerName: formData.customerName,
    companyName: formData.companyName,
    productName: formData.productName,
    productDescription: formData.productDescription,
    offerDetails: formData.offerDetails,
    tone: formData.tone,
    emailLength: formData.emailLength,
  });
  return response.data;
};

export const getHistory = async () => {
  const response = await api.get('/email/history');
  return response.data;
};

export const deleteEmail = async (id) => {
  const response = await api.delete(`/email/${id}`);
  return response.data;
};

export const updateEmail = async (id, updatedData) => {
  const response = await api.put(`/email/${id}`, updatedData);
  return response.data;
};

export default api;
