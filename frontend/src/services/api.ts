import axios from 'axios';
const DAM_API_BASE_URL = import.meta.env.VITE_DAM_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: DAM_API_BASE_URL,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl: string = String(error.config?.url || '');
    const currentPath = window.location.pathname;

    const isPublicShareEndpoint =
      requestUrl.startsWith('/share/') || requestUrl.includes('/share/');

    switch (status) {
      case 401:
        if (requestUrl.includes('/auth/me') || isPublicShareEndpoint) {
          break;
        }
        if (!['/signIn', '/signUp', '/401'].includes(currentPath)) {
          window.location.href = `/signIn?redirectedTo=${encodeURIComponent(currentPath)}`;
        }
        break;
      case 403:
        if (isPublicShareEndpoint) {
          break;
        }
        window.location.href = '/403';
        break;
      case 404:
        window.location.href = '/404';
        break;
      case 500:
      case 502:
      case 503:
        window.location.href = '/500';
        break;
      default:
        break;
    }
    return Promise.reject(error);
  },
);

export default api;
