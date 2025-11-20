// src/pages/Login.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import { login as apiLogin } from '../api/authService'; // ✅ API import

export default function Login() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 10);
    return () => clearTimeout(timer);
  }, []);

  // LoginForm에 전달할 로그인 핸들러
  const handleLogin = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; message?: string; token?: string | null }> => {
    try {
      // authService의 login 함수 호출
      const { user, token } = await apiLogin({ email, password });

      if (user && token) {
        // 로그인 성공 시, 토큰과 함께 성공 상태 반환
        // 토큰은 LoginForm 내부에서 Zustand 스토어에 저장됨
        return { ok: true, token: token };
      } else {
        return { ok: false, message: '로그인 정보가 올바르지 않습니다.' };
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : '로그인 중 오류가 발생했습니다.';
      return { ok: false, message };
    }
  };

  const handleClose = () => {
    navigate('/');
  };

  return (
    <LoginForm
      isOpen={isOpen}
      onClose={handleClose}
      onLogin={handleLogin}  // ✅ 타입 일치
    />
  );
}
