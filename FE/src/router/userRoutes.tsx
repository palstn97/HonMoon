// 예산관리, 업체관리를 포함한 서비스 라우트 모음 파일

import MainLayout from '../layouts/MainLayout';
import Home from '../pages/home';
import Budget from '../pages/budget';
import Vendors from '../pages/Vendors';
import Checklist from '../pages/Checklist';
import Couple from '../pages/Couple/couple';
import Decision from '../pages/Decision';

// 사용자 기능 라우트: MainLayout 안에서 렌더링
const userRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    { path: '/home', element: <Home /> },
    { path: '/budget', element: <Budget /> },
    { path: '/vendors', element: <Vendors /> },
    { path: '/checklist', element: <Checklist /> },
    { path: '/couple', element: <Couple /> },
    { path: '/decisions', element: <Decision />},
  ],
};

export default userRoutes;
