import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Landing: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogin = () => {
    setIsModalOpen(true); // 모달 열기
  };

  const handleClose = () => {
    setIsModalOpen(false); // 모달 닫기
  };

  const handleStartClick = () => {
    navigate('/checklist'); // 체크리스트 페이지로 이동
  };

  const handleLoginSuccess = () => {
    setIsModalOpen(false);
    navigate('/home'); // 로그인 성공 시 홈으로 이동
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

        {/* 모달 */}
        {isModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            onClick={handleClose}
            className="modal-overlay"
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 1000,
              animation: 'modalFadeIn 0.3s ease-out',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="modal-content"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '20px',
                padding: '2.5rem',
                width: '420px',
                maxWidth: '90vw',
                boxShadow:
                  '0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1)',
                textAlign: 'center',
                color: 'white',
                animation: 'modalSlideIn 0.4s ease-out',
              }}
            >
              <h2
                style={{
                  marginBottom: '2rem',
                  fontSize: '1.8rem',
                  fontWeight: '300',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }}
              >
                로그인
              </h2>
              <input
                type="text"
                placeholder="이메일"
                style={{
                  width: '100%',
                  padding: '16px',
                  marginBottom: '1rem',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                }}
                onFocus={(e) => {
                  (e.target as HTMLInputElement).style.border =
                    '1px solid rgba(255, 255, 255, 0.6)';
                  (e.target as HTMLInputElement).style.background =
                    'rgba(255, 255, 255, 0.2)';
                  (e.target as HTMLInputElement).style.transform =
                    'translateY(-2px)';
                }}
                onBlur={(e) => {
                  (e.target as HTMLInputElement).style.border =
                    '1px solid rgba(255, 255, 255, 0.3)';
                  (e.target as HTMLInputElement).style.background =
                    'rgba(255, 255, 255, 0.1)';
                  (e.target as HTMLInputElement).style.transform =
                    'translateY(0)';
                }}
              />
              <input
                type="password"
                placeholder="비밀번호"
                style={{
                  width: '100%',
                  padding: '16px',
                  marginBottom: '2rem',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                }}
                onFocus={(e) => {
                  (e.target as HTMLInputElement).style.border =
                    '1px solid rgba(255, 255, 255, 0.6)';
                  (e.target as HTMLInputElement).style.background =
                    'rgba(255, 255, 255, 0.2)';
                  (e.target as HTMLInputElement).style.transform =
                    'translateY(-2px)';
                }}
                onBlur={(e) => {
                  (e.target as HTMLInputElement).style.border =
                    '1px solid rgba(255, 255, 255, 0.3)';
                  (e.target as HTMLInputElement).style.background =
                    'rgba(255, 255, 255, 0.1)';
                  (e.target as HTMLInputElement).style.transform =
                    'translateY(0)';
                }}
              />
              <button
                onClick={handleLoginSuccess}
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.4)',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  color: 'white',
                  cursor: 'pointer',
                  marginBottom: '1rem',
                  fontSize: '16px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 20px rgba(255, 255, 255, 0.1)',
                }}
                onMouseOver={(e) => {
                  (e.target as HTMLButtonElement).style.background =
                    'rgba(255, 255, 255, 0.3)';
                  (e.target as HTMLButtonElement).style.transform =
                    'translateY(-2px)';
                  (e.target as HTMLButtonElement).style.boxShadow =
                    '0 6px 25px rgba(255, 255, 255, 0.2)';
                }}
                onMouseOut={(e) => {
                  (e.target as HTMLButtonElement).style.background =
                    'rgba(255, 255, 255, 0.2)';
                  (e.target as HTMLButtonElement).style.transform =
                    'translateY(0)';
                  (e.target as HTMLButtonElement).style.boxShadow =
                    '0 4px 20px rgba(255, 255, 255, 0.1)';
                }}
              >
                로그인
              </button>
              <button
                onClick={handleClose}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255, 255, 255, 0.7)',
                  cursor: 'pointer',
                  fontSize: '14px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                }}
                onMouseOver={(e) => {
                  (e.target as HTMLButtonElement).style.color = 'white';
                  (e.target as HTMLButtonElement).style.background =
                    'rgba(255, 255, 255, 0.1)';
                }}
                onMouseOut={(e) => {
                  (e.target as HTMLButtonElement).style.color =
                    'rgba(255, 255, 255, 0.7)';
                  (e.target as HTMLButtonElement).style.background =
                    'transparent';
                }}
              >
                닫기
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 애니메이션 및 반응형 스타일 */}
      <style>{`
        @keyframes modalFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.8) translateY(30px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .modal-content input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .modal-content input::-webkit-input-placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .modal-content input::-moz-placeholder {
          color: rgba(255, 255, 255, 0.6);
          opacity: 1;
        }

        .modal-content input:-ms-input-placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        @media (max-width: 768px) {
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
          .modal-content {
            width: 350px !important;
            padding: 2rem !important;
          }
        }
        @media (max-width: 480px) {
          section {
            padding: 3rem 1rem !important;
          }
          section h1 {
            font-size: 2rem !important;
          }
          .modal-content {
            width: 320px !important;
            padding: 1.5rem !important;
          }
          .modal-content h2 {
            font-size: 1.5rem !important;
            margin-bottom: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Landing;
