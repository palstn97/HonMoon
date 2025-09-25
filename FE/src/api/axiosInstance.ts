// src/api/axiosInstance.ts
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // .env에서 설정한 API 서버 주소
  headers: { "Content-Type": "application/json" },
});

// 요청마다 토큰 자동 첨부
axiosInstance.interceptors.request.use((config) => {
  // 여러 가능한 토큰 키에서 토큰을 찾아서 사용
  const token = localStorage.getItem("accessToken") || 
                localStorage.getItem("authToken") || 
                localStorage.getItem("token");
                
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;