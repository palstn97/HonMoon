import React, { useState } from 'react';
import ChecklistCard from '../components/card/ChecklistCard';
import ChoiceCard from '../components/card/ChoiceCard';

interface ChecklistProps {
  onComplete?: () => void;
}

const Checklist: React.FC<ChecklistProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const steps = [
    {
      title: '결혼 준비, 어떤 것이 필요하신가요?',
      subtitle:
        '원하는 항목을 선택해주시면 맞춤 예비 체크리스트를 제공해드립니다',
      type: 'cards' as const,
      options: [
        {
          id: 'bright_day',
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="100%"
              height="100%"
            >
              <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 6.34L4.93 4.93m11.32 11.32l1.41 1.41M12 7a5 5 0 100 10 5 5 0 000-10z" />
            </svg>
          ),
          title: '밝은 톤',
          description: '화사한 분위기 연출하기',
          category: '웨딩 준비',
          subItems: ['꽃장식', '컬러매칭', '조명설치', '장소꾸미기'],
        },
        {
          id: 'dark_night',
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="100%"
              height="100%"
            >
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          ),
          title: '어두운 톤',
          description: '로맨틱한 분위기로 파티 분위기',
          category: '웨딩 준비',
          subItems: ['무드조명', '캔들장식', '음향설비', '분위기연출'],
        },
        {
          id: 'outdoor_wedding',
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="100%"
              height="100%"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ),
          title: '야외 웨딩',
          description: '자연 속에서 진행하는 야외 웨딩',
          category: '웨딩 준비',
          subItems: ['텐트설치', '날씨대비', '장소섭외', '허가신청'],
        },
      ],
    },
    {
      title: '어떤 준비가 필요하신가요?',
      subtitle:
        '원하는 항목을 선택해주시면 맞춤 체크리스트를 제공해드립니다 (1~3 항목선택)',
      type: 'choice' as const,
      options: [
        {
          id: 'ceremony',
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="100%"
              height="100%"
            >
              <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2c0 .74-.4 1.38-1 1.72v.78h-2v-.78c-.6-.34-1-.98-1-1.72zM20.5 10H19v-.5c0-.82-.68-1.5-1.5-1.5s-1.5.68-1.5 1.5V10h-1.5c-.82 0-1.5.68-1.5 1.5V16c0 .82.68 1.5 1.5 1.5h5c.82 0 1.5-.68 1.5-1.5v-4.5c0-.82-.68-1.5-1.5-1.5z" />
            </svg>
          ),
          title: '상견례',
          description: '양가 인사로 만나는 자리',
        },
        {
          id: 'house',
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="100%"
              height="100%"
            >
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
          ),
          title: '신혼집',
          description: '신혼 생활을 준비하는 단계',
        },
        {
          id: 'budget',
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="100%"
              height="100%"
            >
              <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
            </svg>
          ),
          title: '보증금과 집세비',
          description: '신혼 생활을 위한 준비',
        },
        {
          id: 'wedding_hall',
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="100%"
              height="100%"
            >
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          ),
          title: '웨딩홀',
          description: '웨딩 홀을 섭외 중이신가요',
        },
        {
          id: 'studio',
          icon: (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="100%"
              height="100%"
            >
              <path d="M9 2l1 2h4l1-2h2v1.5L17.5 4c1.38 0 2.5 1.12 2.5 2.5v12c0 1.38-1.12 2.5-2.5 2.5h-11C5.12 21 4 19.88 4 18.5v-12C4 5.12 5.12 4 6.5 4L7 3.5V2h2zm3 5.5c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
          ),
          title: '스튜디오',
          description: '웨딩 촬영을 준비하신가요',
        },
      ],
    },
  ];

  const handleOptionSelect = (optionId: string) => {
    const isSingleSelectStep = currentStep === 0;

    if (isSingleSelectStep) {
      if (selectedOptions[0] === optionId) {
        setSelectedOptions([]);
        return;
      }
      setSelectedOptions([optionId]);
      return;
    }

    if (selectedOptions.includes(optionId)) {
      setSelectedOptions(selectedOptions.filter((id) => id !== optionId));
    } else {
      setSelectedOptions([...selectedOptions, optionId]);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedOptions([]);
    } else {
      if (onComplete) {
        onComplete();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setSelectedOptions([]);
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, rgba(250, 235, 215, 0.3) 0%, rgba(255, 228, 196, 0.2) 50%, rgba(245, 245, 220, 0.3) 100%), url('/coupleImg/couple_img_5.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundAttachment: 'fixed',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2rem 1rem',
        fontFamily: 'Georgia, serif',
        backdropFilter: 'blur(1px)',
      }}
    >
      {/* 오버레이 */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(250, 235, 215, 0.4)',
          backdropFilter: 'blur(2px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* 헤더 */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '1200px',
          marginBottom: '2rem',
        }}
      >
        {currentStep > 0 && (
          <button
            onClick={handleBack}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background:
                'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              border: '1px solid rgba(218, 165, 32, 0.3)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 25px rgba(218, 165, 32, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow =
                '0 12px 30px rgba(218, 165, 32, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow =
                '0 8px 25px rgba(218, 165, 32, 0.3)';
            }}
          >
            ←
          </button>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flex: 1,
            justifyContent: 'center',
          }}
        ></div>
      </div>

      {/* 진행 상태 표시 */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          gap: '12px',
          marginBottom: '3rem',
        }}
      >
        {steps.map((_, index) => (
          <div
            key={index}
            style={{
              width: index === currentStep ? '32px' : '12px',
              height: '12px',
              borderRadius: '6px',
              background:
                index <= currentStep
                  ? 'linear-gradient(135deg, #DAA520 0%, #B8860B 100%)'
                  : 'rgba(255, 255, 255, 0.4)',
              transition: 'all 0.4s ease',
              boxShadow:
                index <= currentStep
                  ? '0 4px 12px rgba(218, 165, 32, 0.3)'
                  : '0 2px 6px rgba(0, 0, 0, 0.1)',
              backdropFilter: 'blur(10px)',
            }}
          />
        ))}
      </div>

      {/* 메인 컨텐츠 */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '800px',
          textAlign: 'center',
          marginBottom: '3rem',
        }}
      >
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: '300',
            color: '#8B4513',
            marginBottom: '1rem',
            lineHeight: '1.3',
            textShadow: '0 2px 4px rgba(139, 69, 19, 0.1)',
            letterSpacing: '1px',
          }}
        >
          {currentStepData.title}
        </h1>
        <p
          style={{
            fontSize: '1.1rem',
            color: '#A0522D',
            margin: '0',
            opacity: 0.9,
            lineHeight: '1.6',
          }}
        >
          {currentStepData.subtitle}
        </p>
      </div>

      {/* 카드 렌더링 */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '3rem',
        }}
      >
        {currentStepData.type === 'cards' ? (
          // ChecklistCard 사용
          <div
            style={{
              display: 'flex',
              gap: '2rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {currentStepData.options.map((option) => (
              <div
                key={option.id}
                onClick={() => handleOptionSelect(option.id)}
                style={{
                  opacity: selectedOptions.includes(option.id) ? 1 : 0.9,
                  transform: selectedOptions.includes(option.id)
                    ? 'scale(1.02)'
                    : 'scale(1)',
                  transition: 'all 0.3s ease',
                }}
              >
                <ChecklistCard
                  title={option.title}
                  description={option.description}
                  icon={option.icon}
                />
              </div>
            ))}
          </div>
        ) : (
          // ChoiceCard 사용
          <ChoiceCard
            width="1000px"
            options={currentStepData.options.map((option) => ({
              icon: option.icon,
              title: option.title,
              description: option.description,
              bgColor: selectedOptions.includes(option.id)
                ? '#DAA520'
                : '#ffffff',
              hoverColor: '#FAEBD7',
              iconBgColor: '#f3f4f6',
              onClick: () => handleOptionSelect(option.id),
              style: {
                background: selectedOptions.includes(option.id)
                  ? 'linear-gradient(135deg, rgba(250, 235, 215, 0.9) 0%, rgba(255, 228, 196, 0.9) 100%)'
                  : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.9) 100%)',
                border: selectedOptions.includes(option.id)
                  ? '2px solid rgba(218, 165, 32, 0.4)'
                  : '1px solid rgba(218, 165, 32, 0.15)',
                transform: selectedOptions.includes(option.id)
                  ? 'translateY(-4px)'
                  : 'translateY(0)',
                boxShadow: selectedOptions.includes(option.id)
                  ? '0 20px 40px rgba(218, 165, 32, 0.2)'
                  : '0 8px 25px rgba(16, 24, 40, 0.04)',
              },
              hoverStyle: {
                transform: 'translateY(-8px)',
                background:
                  'linear-gradient(135deg, rgba(250, 235, 215, 0.9) 0%, rgba(255, 228, 196, 0.9) 100%)',
                border: '2px solid rgba(218, 165, 32, 0.4)',
                boxShadow: '0 20px 40px rgba(218, 165, 32, 0.15)',
              },
            }))}
          />
        )}
      </div>

      {/* 다음 버튼 */}
      <button
        onClick={handleNext}
        disabled={selectedOptions.length === 0}
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '400px',
          padding: '1.2rem 2rem',
          background:
            selectedOptions.length > 0
              ? 'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)'
              : 'rgba(156, 163, 175, 0.5)',
          backdropFilter: 'blur(10px)',
          color: 'white',
          border:
            selectedOptions.length > 0
              ? '1px solid rgba(218, 165, 32, 0.3)'
              : '1px solid rgba(156, 163, 175, 0.3)',
          borderRadius: '12px',
          fontSize: '1.1rem',
          fontWeight: '500',
          cursor: selectedOptions.length > 0 ? 'pointer' : 'not-allowed',
          transition: 'all 0.3s ease',
          textShadow:
            selectedOptions.length > 0
              ? '0 1px 2px rgba(0, 0, 0, 0.2)'
              : 'none',
          boxShadow:
            selectedOptions.length > 0
              ? '0 8px 25px rgba(218, 165, 32, 0.3)'
              : '0 4px 12px rgba(156, 163, 175, 0.2)',
          letterSpacing: '0.5px',
          fontFamily: 'Georgia, serif',
        }}
        onMouseEnter={(e) => {
          if (selectedOptions.length > 0) {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.background =
              'linear-gradient(135deg, rgba(218, 165, 32, 1) 0%, rgba(184, 134, 11, 1) 100%)';
            e.currentTarget.style.boxShadow =
              '0 12px 30px rgba(218, 165, 32, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (selectedOptions.length > 0) {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.background =
              'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)';
            e.currentTarget.style.boxShadow =
              '0 8px 25px rgba(218, 165, 32, 0.3)';
          }
        }}
      >
        {currentStep === steps.length - 1 ? '완료' : '다음'}
      </button>

      {/* 푸터 */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          marginTop: '4rem',
          textAlign: 'center',
          color: '#8B4513',
          fontSize: '0.9rem',
          opacity: 0.8,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(218, 165, 32, 0.2)',
              boxShadow: '0 4px 12px rgba(218, 165, 32, 0.1)',
            }}
          >
            <img
              src="/logo_2.png"
              alt="혼문 로고"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          </div>
          <span style={{ fontWeight: '500', fontSize: '1rem' }}>
            HONMOON WEDDING
          </span>
        </div>

        <p style={{ lineHeight: '1.6', margin: '0' }}>
          웨딩 플래닝 전문가가 제공하는 가이드
          <br />
          스마트하고 체계적인 결혼 준비를 시작하세요
        </p>
      </div>
    </div>
  );
};

export default Checklist;
