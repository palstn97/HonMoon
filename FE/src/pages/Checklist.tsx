// pages/Checklist.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Icon } from '../assets/icons';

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
  const [showHelp, setShowHelp] = useState(false);
  // 진행 스텝
  const [currentStep, setCurrentStep] = useState(0);

  // 카테고리 페이지 상태 추가 (0, 1, 2)
  const [categoryPage, setCategoryPage] = useState(0);

  // 화면에서 임시 하이라이트되는 선택(스텝 이동 시 초기화)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  // 스텝별 최종 선택값
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [, setSelectedCategories] = useState<number[]>([]);
  const [selectedCategoryTitles, setSelectedCategoryTitles] = useState<
    string[]
  >([]);

  // 완료(회원가입 유도) 모달
  const [signupOpen, setSignupOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  // 컴포넌트 마운트 시 저장된 데이터 복원
  useEffect(() => {
    const savedTheme = getTheme();
    const savedChecklist = getChecklistData();

    if (savedTheme) {
      setSelectedTheme(savedTheme);
      setSelectedOptions([savedTheme]);
    }

    if (savedChecklist) {
      setSelectedCategories(savedChecklist.selectedCategories);
    }
  }, []);

  // ✅ LoginForm이 요구하는 시그니처로 맞춰서 반환
  const handleLogin = async (
    email: string,
    password: string,
  ): Promise<{ ok: boolean; message?: string }> => {
    try {
      await login(email, password); // useUserStore.login
      setLoginOpen(false);
      return { ok: true }; // ✅ 반드시 객체 반환
    } catch (e) {
      if (import.meta.env.DEV) console.error(e);
      const message = e instanceof Error ? e.message : '로그인 실패';
      return { ok: false, message }; // ✅ 실패도 객체 반환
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

  // ESC로 로그인 모달 닫기
  useEffect(() => {
    if (!loginOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLoginOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [loginOpen]);

  // 18개 카테고리 옵션 정의
  const getAllCategoryOptions = () => [
    {
      id: 'studio',
      icon: <Icon name="스튜디오" size={40} />,
      title: '스튜디오',
      description: '웨딩 촬영 준비',
    },
    {
      id: 'dress',
      icon: <Icon name="드레스" size={40} />,
      title: '드레스',
      description: '신부 드레스 선택',
    },
    {
      id: 'makeup',
      icon: <Icon name="메이크업" size={40} />,
      title: '메이크업',
      description: '신부 메이크업 예약',
    },
    {
      id: 'house',
      icon: <Icon name="신혼집" size={40} />,
      title: '신혼집',
      description: '신혼 생활을 준비하는 단계',
    },
    {
      id: 'deposit',
      icon: <Icon name="보증규모" size={40} />,
      title: '보증규모',
      description: '신혼집 보증금 및 전세 규모',
    },
    {
      id: 'ceremony',
      icon: <Icon name="상견례" size={40} />,
      title: '상견례',
      description: '양가 인사로 만나는 자리',
    },
    {
      id: 'wedding_planner',
      icon: <Icon name="웨딩플래너" size={40} />,
      title: '웨딩플래너',
      description: '웨딩 준비 전문가 상담',
    },
    {
      id: 'wedding_band',
      icon: <Icon name="웨딩밴드" size={40} />,
      title: '웨딩밴드',
      description: '결혼반지 선택',
    },
    {
      id: 'honeymoon',
      icon: <Icon name="신혼여행" size={40} />,
      title: '신혼여행',
      description: '허니문 여행지 선택',
    },
    {
      id: 'ceremonial_attire',
      icon: <Icon name="예복" size={40} />,
      title: '예복',
      description: '신랑 예복 준비',
    },
    {
      id: 'snap',
      icon: <Icon name="본식스냅" size={40} />,
      title: '본식 스냅',
      description: '본식 당일 스냅 촬영',
    },
    {
      id: 'studio_photo',
      icon: <Icon name="스튜디오" size={40} />,
      title: '스튜디오 촬영',
      description: '실내 스튜디오에서 촬영',
    },
    {
      id: 'parents_hanbok',
      icon: <Icon name="혼주한복" size={40} />,
      title: '혼주 한복',
      description: '양가 어머님 한복 준비',
    },
    {
      id: 'parents_makeup',
      icon: <Icon name="메이크업" size={40} />,
      title: '혼주 메이크업',
      description: '양가 어머님 메이크업',
    },
    {
      id: 'invitation',
      icon: <Icon name="청첩장" size={40} />,
      title: '청첩장',
      description: '결혼 초대장 제작',
    },
    {
      id: 'prewedding_video',
      icon: <Icon name="식전영상" size={40} />,
      title: '식전영상',
      description: '결혼식 시작 전 상영 영상',
    },
    {
      id: 'souvenir',
      icon: <Icon name="답례품" size={40} />,
      title: '답례품',
      description: '하객들께 드릴 답례품',
    },
    {
      id: 'gratitude_fee',
      icon: <Icon name="사례비" size={40} />,
      title: '사례비',
      description: '식장 관계자 사례비',
    },
  ];

  // 렌더 데이터 (페이지별로 카테고리 분할)
  const steps: Step[] = [
    {
      type: 'cards',
      options: [
        {
          id: 'bright_day',
          icon: <Icon name="웨딩홀_밝은" size={40} />,
          title: '밝은 홀',
        },
        {
          id: 'dark_night',
          icon: <Icon name="웨딩홀_어두운" size={40} />,
          title: '어두운 홀',
        },
        {
          id: 'outdoor_wedding',
          icon: <Icon name="웨딩홀_야외웨딩" size={40} />,
          title: '야외 웨딩',
        },
      ],
    },
    {
      type: 'choice',
      options: getAllCategoryOptions().slice(
        categoryPage * 6,
        (categoryPage + 1) * 6,
      ),
    },
  ];

  const cardsStep = steps.find((s): s is CardsStep => s.type === 'cards');
  const themeTitle: string | undefined = selectedTheme
    ? cardsStep?.options.find((o) => o.id === selectedTheme)?.title
    : undefined;

  // 선택 처리
  const handleOptionSelect = (optionId: string) => {
    if (currentStep === 0) {
      setSelectedOptions((prev) => (prev[0] === optionId ? [] : [optionId]));
    } else {
      setSelectedOptions((prev) =>
        prev.includes(optionId)
          ? prev.filter((id) => id !== optionId)
          : [...prev, optionId],
      );
    }
  };

  // 내비게이션 (페이지네이션 로직 추가)
  const handleNext = () => {
    if (currentStep === 0) {
      // 테마 선택 완료
      if (selectedOptions[0]) {
        const theme = selectedOptions[0];
        setSelectedTheme(theme);
        saveTheme(theme);
      }
      setCurrentStep(1);
      setCategoryPage(0);
      setSelectedOptions([]);
      return;
    }

    // 카테고리 선택 단계
    if (categoryPage < 2) {
      // 다음 페이지로
      setCategoryPage(categoryPage + 1);
    } else {
      // 완료 - 카테고리 매핑
      const categoryMap: Record<string, number> = {
        studio: 1,
        dress: 2,
        makeup: 3,
        house: 4,
        deposit: 5,
        ceremony: 6,
        wedding_planner: 7,
        wedding_band: 8,
        honeymoon: 9,
        ceremonial_attire: 10,
        snap: 11,
        studio_photo: 12,
        parents_hanbok: 13,
        parents_makeup: 14,
        invitation: 15,
        prewedding_video: 16,
        souvenir: 17,
        gratitude_fee: 18,
      };

      const selectedCategoryNumbers = selectedOptions
        .map((id) => categoryMap[id])
        .filter(Boolean);
      setSelectedCategories(selectedCategoryNumbers);

      // 선택된 카테고리의 타이틀 저장
      const allOptions = getAllCategoryOptions();
      const selectedTitles = selectedOptions
        .map((id) => allOptions.find((option) => option.id === id)?.title)
        .filter(Boolean) as string[];
      setSelectedCategoryTitles(selectedTitles);

      saveChecklistData(selectedCategoryNumbers);
      setSignupOpen(true);
    }
  };

  const handleBack = () => {
    if (currentStep === 1) {
      if (categoryPage > 0) {
        setCategoryPage(categoryPage - 1);
      } else {
        setCurrentStep(0);
        setSelectedOptions(selectedTheme ? [selectedTheme] : []);
      }
    }
  };

  // 회원가입 페이지로 이동
  const goSignup = () => {
    navigate('/signup');
    onComplete?.();
  };

  const currentStepData = steps[currentStep];

  // 진행 가능 여부
  const canProceed = () => {
    if (currentStep === 0) {
      return selectedOptions.length > 0;
    } else {
      return categoryPage < 2 || selectedOptions.length > 0;
    }
  };

  // 버튼 텍스트
  const getButtonText = () => {
    if (currentStep === 0) return '다음';
    if (categoryPage < 2) return '다음';
    return '완료';
  };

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
                className="hover:cursor-pointer text-base md:text-lg  underline
             decoration-amber-700/40 hover:decoration-amber-700 hover:text-amber-800
             focus:outline-none focus:ring-2 focus:ring-amber-700/40 rounded px-2 py-1"
              >
                이미 계정이 있으신가요?{' '}
                <span className="font-extrabold">로그인</span>
              </button>
            </div>

            <CheckHeader currentStep={currentStep} />

            {/* 카테고리 페이지 표시 */}
            {currentStep === 1 && (
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 mb-4">
                  {[0, 1, 2].map((page) => (
                    <div
                      key={page}
                      className={`w-3 h-3 rounded-full ${
                        categoryPage === page ? 'bg-amber-400' : 'bg-amber-100'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="w-full flex justify-center">
              <div className="w-full max-w-[1400px]">
                <div className="w-full flex justify-center mb-8 pb-10">
                  {currentStepData.type === 'cards' ? (
                    <div
                      role="radiogroup"
                      aria-label="홀 테마 선택"
                      className="flex gap-6 flex-wrap justify-center"
                    >
                      {currentStepData.options.map((o) => {
                        const selected = selectedOptions[0] === o.id;
                        const v = idToVariant(o.id);

                        const tone = {
                          bright: {
                            ring: 'ring-amber-400/50',
                            ringActive: 'ring-amber-500/70',
                            borderActive: 'border-amber-300/70',
                            shadowActive:
                              'shadow-[0_12px_28px_rgba(245,158,11,0.18)]',
                            dot: 'bg-amber-500',
                            edge: 'from-amber-200/40 to-transparent',
                            tint: 'bg-[radial-gradient(900px_320px_at_0%_-10%,rgba(253,244,215,0.45),transparent),radial-gradient(700px_280px_at_100%_110%,rgba(255,234,167,0.35),transparent)]',
                            label: 'text-amber-700',
                          },
                          dark: {
                            ring: 'ring-zinc-500/40',
                            ringActive: 'ring-zinc-600/70',
                            borderActive: 'border-zinc-300/70',
                            shadowActive:
                              'shadow-[0_12px_28px_rgba(24,24,27,0.20)]',
                            dot: 'bg-zinc-700',
                            edge: 'from-zinc-300/30 to-transparent',
                            tint: 'bg-[radial-gradient(900px_320px_at_0%_-10%,rgba(230,230,230,0.35),transparent),radial-gradient(700px_280px_at_100%_110%,rgba(200,200,200,0.28),transparent)]',
                            label: 'text-zinc-700',
                          },
                          outdoor: {
                            ring: 'ring-emerald-400/45',
                            ringActive: 'ring-emerald-500/70',
                            borderActive: 'border-emerald-300/70',
                            shadowActive:
                              'shadow-[0_12px_28px_rgba(16,185,129,0.18)]',
                            dot: 'bg-emerald-600',
                            edge: 'from-emerald-200/40 to-transparent',
                            tint: 'bg-[radial-gradient(900px_320px_at_0%_-10%,rgba(214,247,226,0.45),transparent),radial-gradient(700px_280px_at_100%_110%,rgba(172,230,198,0.35),transparent)]',
                            label: 'text-emerald-700',
                          },
                        }[v];

                        return (
                          <button
                            key={o.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedOptions((prev) =>
                                  prev[0] === o.id ? [] : [o.id],
                                );
                              }
                            }}
                            onClick={() =>
                              setSelectedOptions((prev) =>
                                prev[0] === o.id ? [] : [o.id],
                              )
                            }
                            className={[
                              // 크기/레이아웃
                              'hover:cursor-pointer group relative w-[260px] h-[200px] rounded-2xl p-5 text-center',
                              'transition-all duration-300',
                              // 글래스 카드 바디
                              'bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60',
                              'border border-stone-900/10 shadow-[0_6px_20px_rgba(0,0,0,0.06)]',
                              // 호버/포커스
                              'hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]',
                              'focus-visible:outline-none focus-visible:ring-2',
                              selected ? tone.ringActive : tone.ring,
                              selected ? tone.borderActive : '',
                              selected ? tone.shadowActive : '',
                            ].join(' ')}
                          >
                            {/* subtle edge lighting */}
                            <div
                              aria-hidden
                              className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b ${tone.edge}`}
                            />

                            {/* 라디오 체크 점 */}
                            <span
                              aria-hidden
                              className={[
                                'absolute top-3 left-3 w-5 h-5 rounded-full border',
                                selected
                                  ? `${tone.dot} border-transparent`
                                  : 'bg-white border-black/10',
                              ].join(' ')}
                            />

                            {/* 콘텐츠 */}
                            <div className="relative z-[1] h-full grid place-items-center">
                              <div className="flex flex-col items-center gap-3">
                                {/* 원형 아바타 */}
                                <span
                                  className={[
                                    'grid place-items-center w-[90px] h-[90px] rounded-full bg-white',
                                    'border-2 shadow-sm transition-colors',
                                    selected
                                      ? tone.borderActive.replace(
                                          'border-',
                                          'border-',
                                        )
                                      : 'border-black/10',
                                  ].join(' ')}
                                >
                                  <span className="scale-125">{o.icon}</span>
                                </span>
                                {/* 라벨 */}
                                <span
                                  className={`text-sm ${
                                    selected
                                      ? `${tone.label} font-semibold`
                                      : 'text-stone-600'
                                  }`}
                                >
                                  {o.title}
                                </span>
                              </div>
                            </div>

                            {/* 선택/호버 틴트 */}
                            <div
                              aria-hidden
                              className={[
                                'pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300',
                                tone.tint,
                                selected
                                  ? 'opacity-100'
                                  : 'opacity-0 group-hover:opacity-100',
                              ].join(' ')}
                            />
                          </button>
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
                        className:
                          'grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4',
                      }))}
                    />
                  )}
                </div>

                <div className="w-full flex justify-center">
                  <div className="flex w-full max-w-[520px] items-center justify-center gap-3">
                    {(currentStep > 0 || categoryPage > 0) && (
                      <BackButton onClick={handleBack} size="md" />
                    )}

                    <PassButton
                      onClick={handleNext}
                      disabled={!canProceed()}
                      size="md"
                      color="rose"
                    >
                      {getButtonText()}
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
              // ✅ 기존 top/translate 끊고, 컨테이너 기준으로 더 안쪽
              className="top-auto translate-y-0 bottom-16 right-8 md:bottom-20 md:right-24 lg:right-40"
              // 컨테이너(max-w-[1100px]) 우측에서 24px 안쪽 고정 (선택)
              // style={{ right: 'max(1rem, calc((100vw - 1100px)/2 + 24px))' }}
            />
          )}

          {/* 이미지 모달 */}
          <ModalGallery
            open={previewOpen}
            panelClassName="mx-4 md:mx-12 mt-6"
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
            panelClassName="mx-4 md:mx-12"
            themeLabel={themeTitle ?? undefined}
            categoriesLabel={selectedCategoryTitles.join(', ')}
            title={
              <div className="flex items-center gap-2">
                <span className="font-semibold">선택 내용 확인</span>
                <button
                  type="button"
                  onClick={() => setShowHelp((v) => !v)}
                  aria-expanded={showHelp}
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full text-xs
                   bg-amber-500 text-white hover:bg-amber-600 focus:outline-none
                   focus-visible:ring-2 focus-visible:ring-amber-500/50"
                  aria-label="도움말 열기"
                >
                  ?
                </button>
              </div>
            }
          />
        </div>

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
