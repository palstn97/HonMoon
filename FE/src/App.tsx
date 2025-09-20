// src/App.tsx
import './App.css';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/home';
import Budget from './pages/budget';
import Vendors from './pages/Vendors';
import Landing from './pages/Landing';
import { AuthProvider } from './contexts/AuthContext';
import Checklist from './pages/Checklist';
import Decision from './pages/Decision';

function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isSignupMode = pathname.startsWith('/signup');

  return (
    <AuthProvider>
      {/* MainLayout이 Header를 감싸고 있고, Header가 isSignupMode를 쓰는 구조라면 이렇게 전달 */}
      <MainLayout isSignupMode={isSignupMode}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route
            path="/checklist"
            element={<Checklist onComplete={() => navigate('/home')} />}
          />
          <Route path="/budget" element={<Budget />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/decisions" element={<Decision />} />
          {/* 필요하면 회원가입 페이지 라우트 추가 */}
          {/* <Route path="/signup" element={<Signup />} /> */}
          {/* 404 핸들링 원하면: */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </MainLayout>
    </AuthProvider>
  );
}

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

export default AppWrapper;
