// src/api/axiosInstance.ts
import axios from "axios";
import { useUserStore } from "../store/useUserStore"; // ✅ Zustand store 가져오기

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // .env에 설정한 서버 주소
  headers: { "Content-Type": "application/json" },
});

// ✅ 요청마다 Zustand store에서 token 가져오기
axiosInstance.interceptors.request.use((config) => {
  const token = useUserStore.getState().token; // store에서 직접 꺼냄
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
