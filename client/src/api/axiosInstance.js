import axios from 'axios';
import { STORAGE_KEYS } from '../constants/index.js';
import { getItem, removeItem } from '../utils/localStorage.js';
import { parseApiError } from '../utils/errorParser.js';

const baseURL = import.meta.env.MODE === 'production'
  ? '/api/v1'
  : (import.meta.env.VITE_API_URL || 'http://localhost:5001/api/v1');

const axiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach JWT Token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Global 401 Logout & Error Parsing
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const requestUrl = error.config?.url || '';
      const isAuthEndpoint =
        requestUrl.includes('/auth/login') ||
        requestUrl.includes('/auth/register') ||
        requestUrl.includes('/auth/google');

      // Only perform token invalidation logout if 401 occurred on a protected resource with a stored token
      if (!isAuthEndpoint && getItem(STORAGE_KEYS.TOKEN)) {
        const message = error.response.data?.message || '';
        // Only wipe session if server explicitly rejected token validity
        if (
          message.toLowerCase().includes('token') ||
          message.toLowerCase().includes('unauthorized') ||
          message.toLowerCase().includes('deactivated')
        ) {
          removeItem(STORAGE_KEYS.TOKEN);
          removeItem(STORAGE_KEYS.USER);

          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('auth:unauthorized'));
          }
        }
      }
    }

    error.parsedMessage = parseApiError(error);
    return Promise.reject(error);
  }
);

export default axiosInstance;
