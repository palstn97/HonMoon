// 회원가입 전 화면 라우트 모음 파일

import { createBrowserRouter } from 'react-router-dom';
import authRoutes from './authRoute';
import userRoutes from './userRoutes';

const router = createBrowserRouter([
  authRoutes,
  userRoutes,
  // 필요시 adminRoutes 등 추가
]);

export default router;
