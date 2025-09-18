import React, { useState } from 'react';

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
      options: [
        {
          id: 'bright_day',
          icon: '☀️',
          title: '밝은 톤',
          subtitle: '화사한 분위기 연출하기',
          category: '웨딩 준비',
          subItems: ['꽃장식', '컬러매칭', '조명설치', '장소꾸미기'],
        },
        {
          id: 'dark_night',
          icon: '🌙',
          title: '어두운 톤',
          subtitle: '로맨틱한 분위기로 파티기 분위기',
          category: '웨딩 준비',
          subItems: ['무드조명', '캔들장식', '음향설비', '분위기연출'],
        },
        {
          id: 'outdoor_wedding',
          icon: '🔔',
          title: '야외 웨딩',
          subtitle: '자연 속에서 진행하는 야외 웨딩',
          category: '웨딩 준비',
          subItems: ['텐트설치', '날씨대비', '장소섭외', '허가신청'],
        },
      ],
    },
    {
      title: '어떤 준비가 필요하신가요?',
      subtitle:
        '원하는 항목을 선택해주시면 맞춤 체크리스트를 제공해드립니다 (1~3 항목선택)',
      options: [
        {
          id: 'ceremony',
          icon: '👥',
          title: '상견례',
          subtitle: '양가 인사로 만나는 자리',
          category: '',
          subItems: [],
        },
        {
          id: 'dress',
          icon: '🏠',
          title: '신혼집',
          subtitle: '신혼 생활을 준비하는 단계',
          category: '',
          subItems: [],
        },
        {
          id: 'budget',
          icon: '💰',
          title: '보증금과 집세비',
          subtitle: '신혼 생활을 위한 준비',
          category: '',
          subItems: [],
        },
        {
          id: 'wedding_hall',
          icon: '🎵',
          title: '웨딩홀에니',
          subtitle: '웨딩 홀을 섭외 중이신가',
          category: '',
          subItems: [],
        },
        {
          id: 'studio',
          icon: '📸',
          title: '스튜디오',
          subtitle: '웨딩 촬영을 준비하신가',
          category: '',
          subItems: [],
        },
      ],
    },
  ];

  const handleOptionSelect = (optionId: string) => {
    const isSingleSelectStep = currentStep === 0; // 1단계만 단일 선택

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
        background: '#f8f9fa',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2rem 1rem',
      }}
    >
      {/* 헤더 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '600px',
          marginBottom: '2rem',
        }}
      >
        {currentStep > 0 && (
          <button
            onClick={handleBack}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#6c757d',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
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
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <img
              src="/logo.png"
              alt="혼문 로고"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>
      </div>

      {/* 진행 상태 표시 */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '3rem',
        }}
      >
        {steps.map((_, index) => (
          <div
            key={index}
            style={{
              width: index === currentStep ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: index <= currentStep ? '#6366f1' : '#e5e7eb',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* 메인 컨텐츠 */}
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
          textAlign: 'center',
          marginBottom: '3rem',
        }}
      >
        <h1
          style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#1f2937',
            marginBottom: '0.5rem',
            lineHeight: '1.4',
          }}
        >
          {currentStepData.title}
        </h1>
        <p
          style={{
            fontSize: '0.9rem',
            color: '#6b7280',
            margin: '0',
          }}
        >
          {currentStepData.subtitle}
        </p>
      </div>

      {/* 옵션 카드들 */}
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          marginBottom: '3rem',
        }}
      >
        {currentStepData.options.map((option) => (
          <div
            key={option.id}
            onClick={() => handleOptionSelect(option.id)}
            style={{
              background: selectedOptions.includes(option.id)
                ? '#ede9fe'
                : 'white',
              border: selectedOptions.includes(option.id)
                ? '2px solid #6366f1'
                : '1px solid #e5e7eb',
              borderRadius: '12px',
              padding: '1.5rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}
            onMouseOver={(e) => {
              if (!selectedOptions.includes(option.id)) {
                (e.currentTarget as HTMLElement).style.borderColor = '#d1d5db';
                (e.currentTarget as HTMLElement).style.transform =
                  'translateY(-1px)';
              }
            }}
            onMouseOut={(e) => {
              if (!selectedOptions.includes(option.id)) {
                (e.currentTarget as HTMLElement).style.borderColor = '#e5e7eb';
                (e.currentTarget as HTMLElement).style.transform =
                  'translateY(0)';
              }
            }}
          >
            {/* 아이콘 */}
            <div
              style={{
                width: '48px',
                height: '48px',
                background: selectedOptions.includes(option.id)
                  ? '#6366f1'
                  : '#f3f4f6',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                flexShrink: 0,
              }}
            >
              {option.icon}
            </div>

            {/* 텍스트 */}
            <div
              style={{
                flex: 1,
                textAlign: 'left',
              }}
            >
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  margin: '0 0 0.25rem 0',
                }}
              >
                {option.title}
              </h3>
              <p
                style={{
                  fontSize: '0.8rem',
                  color: '#6b7280',
                  margin: '0',
                }}
              >
                {option.subtitle}
              </p>
            </div>

            {/* 체크 표시 */}
            <div
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                border: selectedOptions.includes(option.id)
                  ? 'none'
                  : '2px solid #d1d5db',
                background: selectedOptions.includes(option.id)
                  ? '#6366f1'
                  : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '12px',
                flexShrink: 0,
              }}
            >
              {selectedOptions.includes(option.id) && '✓'}
            </div>
          </div>
        ))}
      </div>

      {/* 다음 버튼 */}
      <button
        onClick={handleNext}
        disabled={selectedOptions.length === 0}
        style={{
          width: '100%',
          maxWidth: '600px',
          padding: '1rem',
          background: selectedOptions.length > 0 ? '#6366f1' : '#d1d5db',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem',
          fontWeight: '500',
          cursor: selectedOptions.length > 0 ? 'pointer' : 'not-allowed',
          transition: 'all 0.3s ease',
        }}
        onMouseOver={(e) => {
          if (selectedOptions.length > 0) {
            (e.target as HTMLButtonElement).style.background = '#5855eb';
          }
        }}
        onMouseOut={(e) => {
          if (selectedOptions.length > 0) {
            (e.target as HTMLButtonElement).style.background = '#6366f1';
          }
        }}
      >
        {currentStep === steps.length - 1 ? '완료' : '다음'}
      </button>

      <div
        style={{
          marginTop: '3rem',
          textAlign: 'center',
          color: '#9ca3af',
          fontSize: '0.8rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            marginBottom: '0.5rem',
          }}
        >
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '4px',
              overflow: 'hidden', // 이미지가 div 안에 딱 맞게
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src="/logo.png"
              alt="혼문 로고"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain', // 로고 비율 유지
              }}
            />
          </div>
          <span>혼문</span>
        </div>

        <p>
          웨딩 플래닝 전문가가 제공하는 가이드
          <br />
          스마트하고 체계적인 결혼 준비를 시작하세요
        </p>
      </div>
    </div>
  );
};

export default Checklist;
