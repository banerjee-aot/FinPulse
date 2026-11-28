import axios, { type InternalAxiosRequestConfig } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1';

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
    'X-Region': 'en-GB',
  },
});

axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  try {
    const raw = localStorage.getItem('finpulse_uk_auth');
    if (raw) {
      const parsed = JSON.parse(raw) as { token?: string; user?: { uniqueId?: string; role?: string } };
      if (parsed.token) {
        config.headers.Authorization = `Bearer ${parsed.token}`;
      }
      if (parsed.user?.uniqueId) {
        config.headers['X-User-Unique-Id'] = parsed.user.uniqueId;
      }
      if (parsed.user?.role) {
        config.headers['X-User-Role'] = parsed.user.role;
      }
    }
  } catch {
    // Storage unavailable in restricted environments
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error?.response?.data?.message || error.message || 'Network request failed';
    return Promise.reject(new Error(message));
  }
);
