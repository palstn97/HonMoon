import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';

export default function Login() {
  const navigate = useNavigate();
  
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
      isOpen={true}
      onClose={handleClose}
      onLogin={handleLogin}
    />
  );
}