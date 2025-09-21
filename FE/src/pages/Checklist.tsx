import React, { useState } from 'react';
import ChecklistCard from '../components/card/ChecklistCard';
import ChoiceCard from '../components/card/ChoiceCard';
import PassButton from '../components/button/PassButton';
import BackButton from '../components/button/BackButton';
import CheckHeader from '../components/common/CheckHeader';
import PreviewRemote from '../components/common/PreviewRemote';
import ModalGallery from '../components/modal/ModalGallery';

interface ChecklistProps {
  onComplete?: () => void;
}

type Step =
  | {
      type: 'cards';
      options: Array<{
        id: string;
        icon: React.ReactNode;
        title: string;
        description?: string;
        // 필요시 부가정보
        category?: string;
        subItems?: string[];
      }>;
    }
  | {
      type: 'choice';
      options: Array<{
        id: string;
        icon: React.ReactNode;
        title: string;
        description?: string;
      }>;
    };

const Checklist: React.FC<ChecklistProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  // ✅ CheckHeader가 타이틀/서브타이틀/단계표시를 전담하므로
  //    steps에는 렌더링에 필요한 "type"과 "options"만 둔다.
  const steps: Step[] = [
    {
      type: 'cards',
      options: [
        {
          id: 'bright_day',
          icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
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
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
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
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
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
      type: 'choice',
      options: [
        {
          id: 'ceremony',
          icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
              <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2c0 .74-.4 1.38-1 1.72v.78h-2v-.78c-.6-.34-1-.98-1-1.72zM20.5 10H19v-.5c0-.82-.68-1.5-1.5-1.5s-1.5.68-1.5 1.5V10h-1.5c-.82 0-1.5.68-1.5 1.5V16c0 .82.68 1.5 1.5 1.5h5c.82 0 1.5-.68 1.5-1.5v-4.5c0-.82-.68-1.5-1.5-1.5z" />
            </svg>
          ),
          title: '상견례',
          description: '양가 인사로 만나는 자리',
        },
        {
          id: 'house',
          icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
          ),
          title: '신혼집',
          description: '신혼 생활을 준비하는 단계',
        },
        {
          id: 'budget',
          icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
              <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
            </svg>
          ),
          title: '보증금과 집세비',
          description: '신혼 생활을 위한 준비',
        },
        {
          id: 'wedding_hall',
          icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          ),
          title: '웨딩홀',
          description: '웨딩 홀을 섭외 중이신가요',
        },
        {
          id: 'studio',
          icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
              <path d="M9 2l1 2h4l1-2h2v1.5L17.5 4c1.38 0 2.5 1.12 2.5 2.5v12c0 1.38-1.12 2.5-2.5 2.5h-11C5.12 21 4 19.88 4 18.5v-12C4 5.12 5.12 4 6.5 4L7 3.5V2h2zm3 5.5c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
          ),
          title: '스튜디오',
          description: '웨딩 촬영을 준비하신가요',
        },
      ],
    },
  ];

  // 테마 체험용 이미지들 (원하는 경로로 교체)
  const themeImages: Record<string, string[]> = {
    bright_day: ['/coupleImg/couple_img_1.jpg', '/coupleImg/couple_img_2.jpg'],
    dark_night: ['/coupleImg/dark_1.jpg', '/coupleImg/dark_2.jpg'],
    outdoor_wedding: ['/coupleImg/outdoor_1.jpg', '/coupleImg/outdoor_2.jpg'],
  };

  // 모달 상태
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<string>('bright_day');
  const [previewIndex, setPreviewIndex] = useState(0);

  const openPreview = (themeId: string) => {
    setPreviewTheme(themeId);
    setPreviewIndex(0);
    setPreviewOpen(true);
  };
  const images = themeImages[previewTheme] || [];
  const handlePrev = () => setPreviewIndex((i) => (i - 1 + images.length) % images.length);
  const handleNextImage = () => setPreviewIndex((i) => (i + 1) % images.length);

  const handleOptionSelect = (optionId: string) => {
    const isSingleSelectStep = currentStep === 0;

    if (isSingleSelectStep) {
      setSelectedOptions((prev) => (prev[0] === optionId ? [] : [optionId]));
      return;
    }

    setSelectedOptions((prev) =>
      prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId]
    );
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((s) => s + 1);
      setSelectedOptions([]);
    } else {
      onComplete?.();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
      setSelectedOptions([]);
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="min-h-screen bg-[#FBF7EF] [font-family:Georgia,serif] text-amber-900">
      <div className="px-4 py-8">
        <div className="mx-auto max-w-[1100px]">
         

          
          <CheckHeader currentStep={currentStep} />

          {/* 카드 영역 */}
          <div className="w-full flex justify-center">
            <div className="w-full max-w-[1400px]">
              <div className="w-full flex justify-center mb-12">
                {currentStepData.type === 'cards' ? (
                  <div className="flex gap-8 flex-wrap justify-center">
                    {currentStepData.options.map((option) => {
                      const selected = selectedOptions.includes(option.id);
                      return (
                        <div
                          key={option.id}
                          onClick={() => handleOptionSelect(option.id)}
                          className={`transition-all duration-300 ${
                            selected ? 'opacity-100 scale-105' : 'opacity-90 scale-100'
                          }`}
                        >
                          <ChecklistCard
                            title={option.title}
                            description={option.description ?? ''}
                            icon={option.icon}
                          />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <ChoiceCard
                    maxWidthClass="max-w-[1400px]"
                    options={currentStepData.options.map((option) => ({
                      icon: option.icon,
                      title: option.title,
                      description: option.description,
                      selected: selectedOptions.includes(option.id),
                      onClick: () => handleOptionSelect(option.id),
                      hoverClass: 'border-amber-500/40',
                      iconBgClass: 'bg-gray-100',
                    }))}
                  />
                )}
              </div>

              {/* ▼ 버튼 그룹: 중앙 정렬 + 나란히 */}
<div className="w-full flex justify-center">
  <div className="flex w-full max-w-[520px] items-center justify-center gap-3">
    {currentStep > 0 && (
      <BackButton onClick={handleBack} children={undefined} />
    )}
    <PassButton
      onClick={handleNext}
      disabled={selectedOptions.length === 0}
    >
      {currentStep === steps.length - 1 ? '완료' : '다음'}
    </PassButton>
  </div>
</div>
            </div>
          </div>
        </div>

        {currentStep === 0 && (
  <PreviewRemote
    title="테마 체험"
    items={[
      { id: 'bright_day', label: '밝은 홀', onClick: () => openPreview('bright_day') },
      { id: 'dark_night', label: '어두운 홀', onClick: () => openPreview('dark_night') },
      { id: 'outdoor_wedding', label: '야외 웨딩', onClick: () => openPreview('outdoor_wedding') },
    ]}
  />
)}

        {/* 이미지 모달 */}
        <ModalGallery
          open={previewOpen}
          title={
            previewTheme === 'bright_day'
              ? '밝은 홀 예시'
              : previewTheme === 'dark_night'
              ? '어두운 홀 예시'
              : '야외 웨딩 예시'
          }
          images={images}
          index={previewIndex}
          onClose={() => setPreviewOpen(false)}
          onPrev={handlePrev}
          onNext={handleNextImage}
        />
      </div>
    </div>
  );
};

export default Checklist;
