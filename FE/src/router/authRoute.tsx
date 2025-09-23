// 회원가입, 로그인, 커플등록 전용 라우트 모임

import Landing from '../pages/Landing';
import Signup from '../pages/Signup';
import Login from '../pages/Login';

// 인증 관련 라우트: MainLayout 안 쓰고 독립적으로 표시
const authRoutes = {
  path: '/',
  children: [
    { path: '/', element: <Landing /> },
    { path: '/signup', element: <Signup /> },
    { path: '/login', element: <Login /> },
  ],
};

export default authRoutes;
