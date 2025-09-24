import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8081', // 백엔드 포트
        changeOrigin: true,
        // 백엔드가 /api 프리픽스를 안 쓴다면: rewrite: p => p.replace(/^\/api/, '')
      },
    },
  },
});
