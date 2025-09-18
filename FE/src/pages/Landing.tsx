import React from 'react';

const Landing: React.FC = () => {
  const handleLogin = () => {
    console.log('로그인 클릭');
  };

  const handleStartClick = () => {
    console.log('시작하기 클릭');
  };

  return (
    <div style={{ fontFamily: 'Georgia, serif', overflowX: 'hidden' }}>
      {/* 메인 섹션 - 배경 이미지와 오버레이 */}
      <section
        style={{
          height: '100vh',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('/coupleImg/couple_img_5.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          color: 'white',
          textAlign: 'center',
        }}
      >
        {/* 로그인 버튼 - 우상단 */}
        <button
          onClick={handleLogin}
          style={{
            position: 'absolute',
            top: '2rem',
            right: '2rem',
            padding: '8px 16px',
            border: '1px solid rgba(255,255,255,0.8)',
            background: 'rgba(255,255,255,0.1)',
            color: 'white',
            fontSize: '14px',
            cursor: 'pointer',
            borderRadius: '20px',
            transition: 'all 0.3s ease',
            fontWeight: '500',
            backdropFilter: 'blur(10px)',
            whiteSpace: 'nowrap',
          }}
          onMouseOver={(e) => {
            (e.target as HTMLButtonElement).style.background =
              'rgba(255,255,255,0.2)';
            (e.target as HTMLButtonElement).style.transform =
              'translateY(-1px)';
          }}
          onMouseOut={(e) => {
            (e.target as HTMLButtonElement).style.background =
              'rgba(255,255,255,0.1)';
            (e.target as HTMLButtonElement).style.transform = 'translateY(0)';
          }}
        >
          로그인
        </button>

        {/* 중앙 컨텐츠 */}
        <div
          style={{
            maxWidth: '600px',
            padding: '0 2rem',
            zIndex: 2,
          }}
        >
          <h1
            style={{
              fontSize: '4rem',
              fontWeight: 300,
              letterSpacing: '4px',
              marginBottom: '2rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              lineHeight: '1.2',
            }}
          >
            HAPPY WEDDING
          </h1>

          <button
            onClick={handleStartClick}
            style={{
              padding: '12px 32px',
              border: '2px solid white',
              background: 'transparent',
              color: 'white',
              fontSize: '16px',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'all 0.3s ease',
              fontWeight: '500',
              letterSpacing: '1px',
            }}
            onMouseOver={(e) => {
              (e.target as HTMLButtonElement).style.background = 'white';
              (e.target as HTMLButtonElement).style.color = '#2c2c2c';
              (e.target as HTMLButtonElement).style.transform =
                'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              (e.target as HTMLButtonElement).style.background = 'transparent';
              (e.target as HTMLButtonElement).style.color = 'white';
              (e.target as HTMLButtonElement).style.transform = 'translateY(0)';
            }}
          >
            시작하기
          </button>
        </div>

        {/* 좌측 소셜 아이콘들 */}
        <div
          style={{
            position: 'absolute',
            left: '2rem',
            bottom: '50%',
            transform: 'translateY(50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
              }}
              onMouseOver={(e) => {
                (e.target as HTMLElement).style.background =
                  'rgba(255,255,255,0.3)';
                (e.target as HTMLElement).style.transform = 'scale(1.1)';
              }}
              onMouseOut={(e) => {
                (e.target as HTMLElement).style.background =
                  'rgba(255,255,255,0.2)';
                (e.target as HTMLElement).style.transform = 'scale(1)';
              }}
            >
              <div
                style={{
                  width: '16px',
                  height: '16px',
                  background: 'white',
                  borderRadius: '50%',
                  opacity: 0.8,
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 반응형 스타일 */}
      <style>{`
        @media (max-width: 768px) {
          section {
            background-attachment: scroll !important;
            background-size: cover !important;
            background-position: center center !important;
          }

          section h1 {
            font-size: 2.5rem !important;
            letter-spacing: 2px !important;
          }

          .login-btn {
            top: 1rem !important;
            right: 1rem !important;
            font-size: 12px !important;
            padding: 6px 12px !important;
          }

          .social-icons {
            display: none !important;
          }
        }

        @media (max-width: 480px) {
          section {
            padding: 2rem 1rem !important;
            background-size: cover !important;
            min-height: 100vh !important;
          }

          section h1 {
            font-size: 2rem !important;
            margin-bottom: 1.5rem !important;
          }
        }

        @media (orientation: landscape) and (max-height: 600px) {
          section {
            background-attachment: scroll !important;
            background-size: cover !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Landing;
