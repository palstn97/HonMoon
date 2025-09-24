// pages/Checklist.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Icon } from '../assets/icons'

import ChecklistCard from '../components/card/ChecklistCard';
import ChoiceCard from '../components/card/ChoiceCard';
import PassButton from '../components/button/PassButton';
import BackButton from '../components/button/BackButton';
import CheckHeader from '../components/common/CheckHeader';
import PreviewRemote from '../components/common/PreviewRemote';
import ModalGallery from '../components/modal/ModalGallery';
import SignupPromptModal from '../components/modal/SignupPromptModal';
import LoginForm from '../components/auth/LoginForm';
import { useUserStore } from '../store/useUserStore';
// import { useAuth } from '../contexts/AuthContext';
import {
  saveTheme,
  saveChecklistData,
  getTheme,
  getChecklistData,
} from '../utils/checklistStorage';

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
type CardsStep = Extract<Step, { type: 'cards' }>;

// bright_day | dark_night | outdoor_wedding  →  bright | dark | outdoor
const idToVariant = (id: string): 'bright' | 'dark' | 'outdoor' => {
  if (id === 'dark_night') return 'dark';
  if (id === 'outdoor_wedding') return 'outdoor';
  return 'bright';
};

const Checklist: React.FC<ChecklistProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const { login } = useUserStore();
  // 진행 스텝
  const [currentStep, setCurrentStep] = useState(0);

  // 화면에서 임시 하이라이트되는 선택(스텝 이동 시 초기화)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  // 스텝별 최종 선택값
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null); // step0: 단일
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]); // step1: 다중 (number[]로 변경)
  const [selectedCategoryTitles, setSelectedCategoryTitles] = useState<string[]>([]); // 카테고리 타이틀 저장

  // 완료(회원가입 유도) 모달
  const [signupOpen, setSignupOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  // 컴포넌트 마운트 시 저장된 데이터 복원
  useEffect(() => {
    const savedTheme = getTheme();
    const savedChecklist = getChecklistData();

    if (savedTheme) {
      setSelectedTheme(savedTheme);
    }

    if (savedChecklist) {
      setSelectedCategories(savedChecklist.selectedCategories);
    }
  }, []);

  const handleLogin = async (email: string, password: string) => {
    try {
      await login(email, password);
      setLoginOpen(false);
      // 필요시: navigate('/');
    } catch (e) {
      if (import.meta.env.DEV) console.error(e);
    }
  };

  // 프리뷰(리모컨/모달)
  const themeImages = useMemo<Record<string, string[]>>(
    () => ({
      bright_day: [
        '/hallImg/bright/bright_1.jpg',
        '/hallImg/bright/bright_2.jpg',
        '/hallImg/bright/bright_3.png',
        '/hallImg/bright/bright_4.jpg',
        '/hallImg/bright/bright_5.jpg',
      ],
      dark_night: [
        '/hallImg/dark/dark_1.jpg',
        '/hallImg/dark/dark_2.png',
        '/hallImg/dark/dark_3.jpg',
        '/hallImg/dark/dark_4.jpg',
        '/hallImg/dark/dark_5.jpg',
      ],
      outdoor_wedding: [
        '/hallImg/outdoor/outdoor_1.jpg',
        '/hallImg/outdoor/outdoor_2.jpg',
        '/hallImg/outdoor/outdoor_3.jpg',
        '/hallImg/outdoor/outdoor_4.jpg',
        '/hallImg/outdoor/outdoor_5.jpg',
      ],
    }),
    [],
  );
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<string>('bright_day');
  const [previewIndex, setPreviewIndex] = useState(0);
  const images = themeImages[previewTheme] || [];

  const openPreview = (themeId: string) => {
    setPreviewTheme(themeId);
    setPreviewIndex(0);
    setPreviewOpen(true);
  };
  const handlePrevImage = () => {
    if (images.length === 0) return;
    setPreviewIndex((i) => (i - 1 + images.length) % images.length);
  };
  const handleNextImage = () => {
    if (images.length === 0) return;
    setPreviewIndex((i) => (i + 1) % images.length);
  };

  // 1단계 외에는 리모컨/모달 닫기
  useEffect(() => {
    if (currentStep !== 0) setPreviewOpen(false);
  }, [currentStep]);

  // ESC로 로그인 모달 닫기 (접근성)
  useEffect(() => {
    if (!loginOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLoginOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [loginOpen]);

  // 렌더 데이터
  const steps: Step[] = [
  {
    type: 'cards',
    options: [
      { id: 'bright_day', icon: <Icon name="웨딩홀_밝은" size={40} />, title: '밝은 홀' },
      { id: 'dark_night', icon: <Icon name="웨딩홀_어두운" size={40} />, title: '어두운 홀' },
      { id: 'outdoor_wedding', icon: <Icon name="웨딩홀_야외웨딩" size={40} />, title: '야외 웨딩' },
    ],
  },
  {
    type: 'choice',
    options: [
      { id: 'studio', icon: <Icon name="스튜디오" size={40} />, title: '스튜디오' },
      { id: 'dress', icon: <Icon name="드레스" size={40} />, title: '드레스' },
      { id: 'makeup', icon: <Icon name="메이크업" size={40} />, title: '메이크업' },
      { id: 'house', icon: <Icon name="신혼집" size={40} />, title: '신혼집' },
      { id: 'deposit', icon: <Icon name="보증규모" size={40} />, title: '보증규모' },
      { id: 'ceremony', icon: <Icon name="상견례" size={40} />, title: '상견례' },
      { id: 'wedding_planner', icon: <Icon name="웨딩플래너" size={40} />, title: '웨딩플래너' },
      { id: 'wedding_band', icon: <Icon name="웨딩밴드" size={40} />, title: '웨딩밴드' },
      { id: 'honeymoon', icon: <Icon name="신혼여행" size={40} />, title: '신혼여행' },
      { id: 'ceremonial_attire', icon: <Icon name="예복" size={40} />, title: '예복' },
      { id: 'snap', icon: <Icon name="본식스냅" size={40} />, title: '본식 스냅' },
      { id: 'studio_photo', icon: <Icon name="스튜디오" size={40} />, title: '스튜디오 촬영' },
      { id: 'parents_hanbok', icon: <Icon name="혼주한복" size={40} />, title: '혼주 한복' },
      { id: 'parents_makeup', icon: <Icon name="메이크업" size={40} />, title: '혼주 메이크업' },
      { id: 'invitation', icon: <Icon name="청첩장" size={40} />, title: '청첩장' },
      { id: 'prewedding_video', icon: <Icon name="식전영상" size={40} />, title: '식전영상' },
      { id: 'souvenir', icon: <Icon name="답례품" size={40} />, title: '답례품' },
      { id: 'gratitude_fee', icon: <Icon name="사례비" size={40} />, title: '사례비' },
    ],
  },
]
  const cardsStep = steps.find((s): s is CardsStep => s.type === 'cards');
  const themeTitle: string | undefined = selectedTheme
    ? cardsStep?.options.find((o) => o.id === selectedTheme)?.title
    : undefined;

  // 선택 처리
  const handleOptionSelect = (optionId: string) => {
    if (currentStep === 0) {
      setSelectedOptions((prev) => (prev[0] === optionId ? [] : [optionId])); // 단일
    } else {
      setSelectedOptions((prev) =>
        prev.includes(optionId)
          ? prev.filter((id) => id !== optionId)
          : [...prev, optionId],
      ); // 다중
    }
  };

  // 내비게이션
  const handleNext = () => {
    if (currentStep === 0) {
      if (selectedOptions[0]) {
        const theme = selectedOptions[0];
        setSelectedTheme(theme);
        saveTheme(theme); // 테마 영구 저장
      }
      setCurrentStep(1);
      setSelectedOptions([]);
      return;
    }

    // 카테고리 선택 완료 - string[]을 number[]로 변환
    const categoryMap: Record<string, number> = {
      ceremony: 1,
      house: 2,
      budget: 3,
      wedding_hall: 4,
      studio: 5,
    };

    const selectedCategoryNumbers = selectedOptions
      .map((id) => categoryMap[id])
      .filter(Boolean);
    setSelectedCategories(selectedCategoryNumbers);

    // 선택된 카테고리의 타이틀 저장
    const choiceStep = steps[1];
    if (choiceStep.type === 'choice') {
      const selectedTitles = selectedOptions
        .map(id => choiceStep.options.find(option => option.id === id)?.title)
        .filter(Boolean) as string[];
      setSelectedCategoryTitles(selectedTitles);
    }

    saveChecklistData(selectedCategoryNumbers); // 카테고리 15분 임시 저장

    setSignupOpen(true);
  };

  const handleBack = () => {
    if (currentStep === 1) {
      setCurrentStep(0);
      setSelectedOptions(selectedTheme ? [selectedTheme] : []);
    }
  };

  // 회원가입 페이지로 이동
  const goSignup = () => {
    navigate('/signup');
    onComplete?.();
  };

  const currentStepData = steps[currentStep];

  // 렌더
  return (
    <div className="min-h-screen bg-[#FBF7EF] [font-family:Georgia,serif] text-amber-900">
      <div
        className={`min-h-screen bg-[#FBF7EF] [font-family:Georgia,serif] text-amber-900
      ${currentStep === 0 ? 'pb-28 md:pb-0' : ''}`}
      >
        <div className="px-4 py-8">
          <div className="mx-auto max-w-[1100px]">
            <div className="w-full flex justify-center mb-4">
              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="text-sm underline decoration-amber-700/40 hover:decoration-amber-700 hover:text-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-700/40 rounded px-2 py-1"
              >
                이미 계정이 있으신가요?{' '}
                <span className="font-semibold">로그인</span>
              </button>
            </div>

            <CheckHeader currentStep={currentStep} />

            <div className="w-full flex justify-center">
              <div className="w-full max-w-[1400px]">
                <div className="w-full flex justify-center mb-8">
                  {currentStepData.type === 'cards' ? (
                    <div className="flex gap-8 flex-wrap justify-center">
                      {currentStepData.options.map((option) => {
                        const isSelected = selectedOptions.includes(option.id);
                        return (
                          <div
                            key={option.id}
                            // 클릭은 카드 내부 onSelect에서 처리 → 여기선 연출만
                            className={`transition-all duration-300 ${
                              isSelected
                                ? 'scale-105 opacity-100'
                                : 'scale-100 opacity-90'
                            }`}
                          >
                            <ChecklistCard
                              title={option.title}
                              description={option.description ?? ''}
                              media={option.icon} // icon → media
                              variant={idToVariant(option.id)} // 테마별 스킨
                              isSelected={isSelected} // 선택 상태
                              onSelect={() => handleOptionSelect(option.id)} // 토글
                              subItems={option.subItems}
                            />
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <ChoiceCard
                      maxWidthClass="max-w-[900px]"
                      options={currentStepData.options.map((option) => ({
                        icon: option.icon,
                        title: option.title,
                        description: option.description,
                        selected: selectedOptions.includes(option.id),
                        onClick: () => handleOptionSelect(option.id),
                        hoverClass: 'border-amber-500/40',
                        iconBgClass: 'bg-gray-100',
                        bgColor: 'bg-white',
                        hoverColor: 'hover:bg-amber-50',
                        iconBgColor: 'bg-gray-100',
                      }))}
                    />
                  )}
                </div>

                <div className="w-full flex justify-center">
                  <div className="flex w-full max-w-[520px] items-center justify-center gap-3">
                    {currentStep > 0 && (
                      <BackButton onClick={handleBack} size="md" />
                    )}

                    <PassButton
                      onClick={handleNext}
                      disabled={selectedOptions.length === 0}
                      size="md"
                      color="rose"
                    >
                      {currentStep === 0 ? '다음' : '완료'}
                    </PassButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* 리모컨은 1단계에서만 노출 */}
          {currentStep === 0 && (
            <PreviewRemote
              title="테마 체험"
              items={[
                {
                  id: 'bright_day',
                  label: '밝은 홀',
                  onClick: () => openPreview('bright_day'),
                },
                {
                  id: 'dark_night',
                  label: '어두운 홀',
                  onClick: () => openPreview('dark_night'),
                },
                {
                  id: 'outdoor_wedding',
                  label: '야외 웨딩',
                  onClick: () => openPreview('outdoor_wedding'),
                },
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
            onPrev={handlePrevImage}
            onNext={handleNextImage}
          />

          <SignupPromptModal
            open={signupOpen}
            onClose={() => setSignupOpen(false)}
            onConfirm={goSignup}
            themeLabel={themeTitle ?? undefined}
            categoriesLabel={selectedCategoryTitles.join(', ')}
          />
        </div>

        {/* ✅ 로그인 모달 */}
        <LoginForm
          isOpen={loginOpen}
          onClose={() => setLoginOpen(false)}
          onLogin={handleLogin}
        />
      </div>
    </div>
  );
};

export default Checklist;
