// 라우터 파일 (예: userRoutes.js)
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/home';
import Budget from '../pages/Budget/Budget';
import CardRecommend from '../pages/Budget/CardRecommend';
import Vendors from '../pages/Vendors';
import Checklist from '../pages/Checklist';
import Couple from '../pages/Couple/couple';
import Decision from '../pages/Decision';

const userRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    { path: '/home', element: <Home /> },
    { 
      path: '/budget', 
      children: [
        { index: true, element: <Budget /> }, // /budget → Budget.tsx
        { path: 'card-recommend', element: <CardRecommend /> }, // /budget/card-recommend → CardRecommend.tsx
      ]
    },
    { path: '/vendors', element: <Vendors /> },
    { path: '/checklist', element: <Checklist /> },
    { path: '/couple', element: <Couple /> },
    { path: '/decisions', element: <Decision />},
  ],
};

export default userRoutes;