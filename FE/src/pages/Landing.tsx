import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import { useUserStore } from '../store/useUserStore';

const Landing: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  const loginUser = useUserStore((state) => state.login);

  useEffect(() => {
    // 컴포넌트 마운트 후 애니메이션 트리거
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = () => setIsModalOpen(true);
  const handleClose = () => setIsModalOpen(false);

  const handleStartClick = () => {
    navigate('/checklist');
  };

  const handleLoginSubmit = async (
    email: string,
    password: string,
  ): Promise<{ ok: boolean; message?: string }> => {
    try {
      // const { user, token } = await loginUser({ email, password }); // { user, token: string | null }
      const success = await loginUser(email, password);

      if (!success) {
        return { ok: false, message: '로그인 토큰이 없습니다.' };
      }

      // // ✅ localStorage는 string만 허용
      // localStorage.setItem('authToken', token);

      // // ✅ userId는 응답의 user 안에서 뽑자. (id, userId, email 중 있는 값 우선)
      // localStorage.setItem('userId', String(user.id));
      // localStorage.setItem('userEmail', user.email);

      setIsModalOpen(false);
      navigate('/home');
      return { ok: true };
    } catch (err) {
      if (import.meta.env.DEV) console.error('로그인 오류:', err);
      const message =
        err instanceof Error ? err.message : '로그인에 실패했습니다.';
      return { ok: false, message };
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
          backgroundPosition: 'center 60%',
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

        {/* 로고 이미지 (상단 중앙) */}
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 flex items-center justify-center select-none">
          <img
            src="/logo_2.png"
            alt="혼문 로고"
            draggable={false}
            className="h-28 md:h-36 lg:h-40 w-auto pointer-events-none"
            style={{
              filter:
                'brightness(1.2) contrast(1.3) drop-shadow(2px 2px 8px rgba(0,0,0,0.7))',
            }}
          />
        </div>

        {/* 중앙 컨텐츠 */}
        <div className="max-w-2xl px-8 z-10 flex flex-col items-center justify-center h-full">
          <div
            className={`transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <p
              className="text-3xl font-light tracking-wider mb-4 leading-snug text-[#FAEBD7] text-center"
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
            >
              웨딩 플래닝 전문가가 제공하는 가이드
            </p>
          </div>

          <div
            className={`transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.6s' }}
          >
            <p
              className="text-xl font-light tracking-wide mb-8 leading-relaxed text-[#F5F5DC] text-center"
              style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}
            >
              스마트하고 체계적인 결혼 준비를 시작하세요
            </p>
          </div>

          <div
            className={`transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.9s' }}
          >
            <button
              onClick={handleStartClick}
              className="px-8 py-3 bg-transparent text-white text-lg cursor-pointer rounded-lg transition-all duration-300 font-medium tracking-wide hover:bg-white hover:text-gray-800 hover:-translate-y-0.5 border border-white/30 hover:border-white"
            >
              시작하기
            </button>
          </div>
        </div>

        {/* 로그인 모달 */}
        <LoginForm
          isOpen={isModalOpen}
          onClose={handleClose}
          onLogin={handleLoginSubmit}
        />
      </section>
    </div>
  );
};

export default Landing;
