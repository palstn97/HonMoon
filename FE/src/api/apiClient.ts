import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // 쿠키 세션이면 true, JWT만 쓰면 false여도 됨
  timeout: 15000,
});

// Axios 요청 인터셉터
apiClient.interceptors.request.use(
  (config) => {
    const { token } = useAuthStore.getState();
    console.log('Intercepting request. Token:', token);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Authorization header set:', config.headers.Authorization);
    } else {
      console.log('No token found.');
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Axios 응답 인터셉터: 로그인 등 응답 헤더에서 Authorization을 감지해 토큰 저장
apiClient.interceptors.response.use(
  (response) => {
    try {
      const headers = response?.headers || ({} as Record<string, string>);
      const authHeader =
        (headers['authorization'] as string | undefined) ||
        (headers['Authorization'] as string | undefined);
      if (authHeader) {
        const m = authHeader.match(/Bearer\s+(.+)$/i);
        if (m && m[1]) {
          console.log('Captured token from response header');
          useAuthStore.getState().setToken(m[1]);
        }
      }
    } catch {
      /* empty */
    }
    return response;
  },
  (error) => {
    try {
      const headers =
        error?.response?.headers || ({} as Record<string, string>);
      const authHeader =
        (headers['authorization'] as string | undefined) ||
        (headers['Authorization'] as string | undefined);
      if (authHeader) {
        const m = authHeader.match(/Bearer\s+(.+)$/i);
        if (m && m[1]) {
          console.log('Captured token from error response header');
          useAuthStore.getState().setToken(m[1]);
        }
      }
    } catch {
      /* empty */
    }
    return Promise.reject(error);
  },
);

export default apiClient;
