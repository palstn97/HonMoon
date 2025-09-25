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

  // ✅ LoginForm이 요구하는 시그니처로 맞춤
  const handleLogin = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; message?: string }> => {
    try {
      const { user, token } = await apiLogin({ email, password });
      if (!token) return { ok: false, message: '로그인 토큰이 없습니다.' };

      localStorage.setItem('authToken', token);
      localStorage.setItem('userId', String(user.id));
      localStorage.setItem('userEmail', user.email);

      // 🔸 라우팅은 한 곳만: LoginForm 내부에서 이미 navigate('/home') 한다면 여긴 반환만
      // navigate('/home');
      return { ok: true };
    } catch (e) {
      const message = e instanceof Error ? e.message : '로그인에 실패했습니다.';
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
