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
      const success = await loginUser(email, password);
      if (!success) {
        return { ok: false, message: '로그인 토큰이 없습니다.' };
      }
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
      {/* 메인 섹션 - 배경 이미지 + 오버레이 (인라인 스타일 제거) */}
      <section
        className="
          relative h-screen flex flex-col items-center justify-center text-white text-center overflow-hidden
          bg-no-repeat bg-cover
          bg-[url('/coupleImg/couple_img_5.jpg')]
    bg-[position:50%_68%]
    lg:bg-[position:50%_45%]
    xl:bg-[position:50%_40%]
        "
      >
        {/* 그라디언트 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/30 pointer-events-none" />

        {/* 로그인 버튼 - 우상단 */}
        <button
          onClick={handleLogin}
          className="
            absolute top-8 right-8 rounded-full px-4 py-2 text-sm font-medium cursor-pointer whitespace-nowrap
            border border-white/80 bg-white/10 text-white backdrop-blur-lg
            transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5
          "
        >
          로그인
        </button>

        {/* 로고 이미지 (상단 중앙) */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 transform select-none flex items-center justify-center">
          <img
            src="/logo_2.png"
            alt="혼문 로고"
            draggable={false}
            className="
              h-28 md:h-36 lg:h-40 w-auto pointer-events-none
              filter brightness-110 contrast-125 drop-shadow-[2px_2px_8px_rgba(0,0,0,0.7)]
            "
          />
        </div>

        {/* 중앙 컨텐츠 */}
        <div className="z-10 flex h-full max-w-2xl flex-col items-center justify-center px-8">
          {/* 헤드라인 */}
          <div
            className={`
              transition-all duration-1000 ease-out
              ${
                isLoaded
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }
              delay-300
            `}
          >
            <p className="text-3xl font-light tracking-wider mb-4 leading-snug text-[#FAEBD7] text-center drop-shadow">
              웨딩 플래닝 전문가가 제공하는 가이드
            </p>
          </div>

          {/* 서브텍스트 */}
          <div
            className={`
              transition-all duration-1000 ease-out
              ${
                isLoaded
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }
              delay-500
            `}
          >
            <p className="text-xl font-light tracking-wide mb-8 leading-relaxed text-[#F5F5DC] text-center drop-shadow">
              스마트하고 체계적인 결혼 준비를 시작하세요
            </p>
          </div>

          {/* 시작 버튼 */}
          <div
            className={`
              transition-all duration-1000 ease-out
              ${
                isLoaded
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }
              delay-700
            `}
          >
            <button
              onClick={handleStartClick}
              className="
                rounded-lg border border-white/30 px-8 py-3 text-lg font-medium tracking-wide cursor-pointer
                bg-transparent text-white transition-all duration-300
                hover:bg-white hover:text-gray-800 hover:-translate-y-0.5 hover:border-white
              "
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
