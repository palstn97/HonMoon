import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';

export default function Login() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  // 컴포넌트 마운트 후 애니메이션을 위해 약간 지연 후 열기
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (email: string, password: string) => {
    // 로그인 로직
    console.log('로그인:', email, password);
    navigate('/home');
  };

  const handleClose = () => {
    navigate('/'); // 홈으로 이동
  };

  return (
    <LoginForm
      isOpen={isOpen}
      onClose={handleClose}
      onLogin={handleLogin}
    />
  );
}