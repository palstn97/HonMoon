import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/auth.api';
import LoginForm from '../components/auth/LoginForm';
const Landing: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogin = () => {
    setIsModalOpen(true); // 모달 열기
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const handleStartClick = () => {
    navigate('/checklist');
  };

  const handleLoginSubmit = async (email: string, password: string) => {
    try {
      const response = await login({ email, password });
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userId', response.userId);
      setIsModalOpen(false);
      navigate('/home');
    } catch (err) {
      console.error('로그인 오류:', err);
    }
  };

  return (
    <div className="font-serif overflow-x-hidden">
      {/* 메인 섹션 - 배경 이미지와 오버레이 */}
      <section
        className="h-screen relative flex flex-col justify-center items-center bg-cover text-white text-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('/coupleImg/couple_img_5.jpg')",
          backgroundPosition: 'center 60%', // ← 아래쪽을 더 보여주고 싶으면 50%보다 큰 값
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* 로그인 버튼 - 우상단 */}
        <button
          onClick={handleLogin}
          className="absolute top-8 right-8 px-4 py-2 border border-white/80 bg-white/10 text-white text-sm cursor-pointer rounded-full transition-all duration-300 font-medium backdrop-blur-lg whitespace-nowrap hover:bg-white/20 hover:-translate-y-0.5"
        >
          로그인
        </button>
        <div>
          <h1
            className="text-8xl mt-8 mb-24 text-[#FAEBD7]"
            style={{
              fontFamily: 'Champignon, cursive',
              textShadow: '2px 2px 6px rgba(0,0,0,0.5)',
            }}
          >
            <span
              className="text-8xl mr-2"
              style={{ fontFamily: 'Champignon, cursive' }}
            >
              H
            </span>
            <span style={{ fontFamily: 'Derivia, cursive' }}>ONMOON</span>
          </h1>
        </div>
        {/* 중앙 컨텐츠 */}
        <div className="max-w-2xl px-8 z-10">
          <p
            className="text-3xl font-light tracking-wider mb-4 leading-snug opacity-90 text-[#FAEBD7]"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
          >
            웨딩 플래닝 전문가가 제공하는 가이드
          </p>
          <p
            className="text-xl font-light tracking-wide mb-8 leading-relaxed opacity-80 text-[#F5F5DC]"
            style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}
          >
            스마트하고 체계적인 결혼 준비를 시작하세요
          </p>

          <button
            onClick={handleStartClick}
            className="px-8 py-3 bg-transparent text-white text-lg cursor-pointer rounded-lg transition-all duration-300 font-medium tracking-wide hover:bg-white hover:text-gray-800 hover:-translate-y-0.5"
          >
            시작하기
          </button>
        </div>

        {/* 로그인 모달 */}
        {isModalOpen && (
          <LoginForm
            isOpen={isModalOpen}
            onClose={handleClose}
            onLogin={handleLoginSubmit}
          />
        )}
      </section>

      {/* 반응형 스타일 */}
      <style>{`
        @media (max-width: 768px) {
          section h1 {
            font-size: 2.5rem !important;
            letter-spacing: 2px !important;
          }
        }
        @media (max-width: 480px) {
          section {
            padding: 3rem 1rem !important;
          }
          section h1 {
            font-size: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Landing;
