import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('udqms_token');
    if (token && token !== 'null' && token !== 'undefined') {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    // Check if backend refreshed the token seamlessly
    const refreshedToken = response.headers['x-refreshed-token'];
    if (refreshedToken) {
      localStorage.setItem('udqms_token', refreshedToken);
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    // If backend reports invalid or expired token, clear stale storage
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      const msg = error.response.data?.message || '';
      if (msg.toLowerCase().includes('token') || msg.toLowerCase().includes('expired')) {
        localStorage.removeItem('udqms_token');
        // If not already retried, retry once without the stale header so fallback handles it
        if (!originalRequest._retry) {
          originalRequest._retry = true;
          delete originalRequest.headers['Authorization'];
          return api(originalRequest);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
