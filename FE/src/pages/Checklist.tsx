// // pages/Checklist.tsx
// import React, { useEffect, useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// import ChecklistCard from '../components/card/ChecklistCard';
// import ChoiceCard from '../components/card/ChoiceCard';
// import PassButton from '../components/button/PassButton';
// import BackButton from '../components/button/BackButton';
// import CheckHeader from '../components/common/CheckHeader';
// import PreviewRemote from '../components/common/PreviewRemote';
// import ModalGallery from '../components/modal/ModalGallery';
// import SignupPromptModal from '../components/modal/SignupPromptModal';
// import LoginForm from '../components/auth/LoginForm';
// import { useAuth } from '../contexts/AuthContext';

// interface ChecklistProps {
//   onComplete?: () => void;
// }

// type Step =
//   | {
//       type: 'cards';
//       options: Array<{
//         id: string;
//         icon: React.ReactNode;
//         title: string;
//         description?: string;
//         category?: string;
//         subItems?: string[];
//       }>;
//     }
//   | {
//       type: 'choice';
//       options: Array<{
//         id: string;
//         icon: React.ReactNode;
//         title: string;
//         description?: string;
//       }>;
//     };

// const Checklist: React.FC<ChecklistProps> = ({ onComplete }) => {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   // 진행 스텝
//   const [currentStep, setCurrentStep] = useState(0);

//   // 화면에서 임시 하이라이트되는 선택(스텝 이동 시 초기화)
//   const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

//   // 스텝별 최종 선택값
//   const [selectedTheme, setSelectedTheme] = useState<string | null>(null); // step0: 단일
//   const [selectedCategories, setSelectedCategories] = useState<string[]>([]); // step1: 다중

//   // 완료(회원가입 유도) 모달
//   const [signupOpen, setSignupOpen] = useState(false);

//   const [loginOpen, setLoginOpen] = useState(false);

//   const handleLogin = async (email: string, password: string) => {
//     try {
//       await login(email, password);
//       setLoginOpen(false);
//       // 필요시: navigate('/');
//     } catch (e) {
//       if (import.meta.env.DEV) console.error(e);
//     }
//   };

//   // 프리뷰(리모컨/모달)
//   const themeImages = useMemo<Record<string, string[]>>(
//     () => ({
//       bright_day: [
//         '/coupleImg/couple_img_1.jpg',
//         '/coupleImg/couple_img_2.jpg',
//       ],
//       dark_night: ['/coupleImg/dark_1.jpg', '/coupleImg/dark_2.jpg'],
//       outdoor_wedding: ['/coupleImg/outdoor_1.jpg', '/coupleImg/outdoor_2.jpg'],
//     }),
//     [],
//   );
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [previewTheme, setPreviewTheme] = useState<string>('bright_day');
//   const [previewIndex, setPreviewIndex] = useState(0);
//   const images = themeImages[previewTheme] || [];

//   const openPreview = (themeId: string) => {
//     setPreviewTheme(themeId);
//     setPreviewIndex(0);
//     setPreviewOpen(true);
//   };
//   const handlePrevImage = () => {
//     if (images.length === 0) return;
//     setPreviewIndex((i) => (i - 1 + images.length) % images.length);
//   };
//   const handleNextImage = () => {
//     if (images.length === 0) return;
//     setPreviewIndex((i) => (i + 1) % images.length);
//   };

//   // 1단계 외에는 리모컨/모달 닫기
//   useEffect(() => {
//     if (currentStep !== 0) setPreviewOpen(false);
//   }, [currentStep]);

//   // ESC로 로그인 모달 닫기 (접근성)
//   useEffect(() => {
//     if (!loginOpen) return;
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') setLoginOpen(false);
//     };
//     window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, [loginOpen]);

//   // 렌더 데이터
//   const steps: Step[] = [
//     {
//       type: 'cards',
//       options: [
//         {
//           id: 'bright_day',
//           icon: (
//             <svg
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="100%"
//               height="100%"
//             >
//               <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 6.34L4.93 4.93m11.32 11.32l1.41 1.41M12 7a5 5 0 100 10 5 5 0 000-10z" />
//             </svg>
//           ),
//           title: '밝은 톤',
//           description: '화사한 분위기 연출하기',
//           category: '웨딩 준비',
//           subItems: ['꽃장식', '컬러매칭', '조명설치', '장소꾸미기'],
//         },
//         {
//           id: 'dark_night',
//           icon: (
//             <svg
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="100%"
//               height="100%"
//             >
//               <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
//             </svg>
//           ),
//           title: '어두운 톤',
//           description: '로맨틱한 분위기로 파티 분위기',
//           category: '웨딩 준비',
//           subItems: ['무드조명', '캔들장식', '음향설비', '분위기연출'],
//         },
//         {
//           id: 'outdoor_wedding',
//           icon: (
//             <svg
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="100%"
//               height="100%"
//             >
//               <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
//             </svg>
//           ),
//           title: '야외 웨딩',
//           description: '자연 속에서 진행하는 야외 웨딩',
//           category: '웨딩 준비',
//           subItems: ['텐트설치', '날씨대비', '장소섭외', '허가신청'],
//         },
//       ],
//     },
//     {
//       type: 'choice',
//       options: [
//         {
//           id: 'ceremony',
//           icon: (
//             <svg
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="100%"
//               height="100%"
//             >
//               <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2c0 .74-.4 1.38-1 1.72v.78h-2v-.78c-.6-.34-1-.98-1-1.72zM20.5 10H19v-.5c0-.82-.68-1.5-1.5-1.5s-1.5.68-1.5 1.5V10h-1.5c-.82 0-1.5.68-1.5 1.5V16c0 .82.68 1.5 1.5 1.5h5c.82 0 1.5-.68 1.5-1.5v-4.5c0-.82-.68-1.5-1.5-1.5z" />
//             </svg>
//           ),
//           title: '상견례',
//           description: '양가 인사로 만나는 자리',
//         },
//         {
//           id: 'house',
//           icon: (
//             <svg
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="100%"
//               height="100%"
//             >
//               <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
//             </svg>
//           ),
//           title: '신혼집',
//           description: '신혼 생활을 준비하는 단계',
//         },
//         {
//           id: 'budget',
//           icon: (
//             <svg
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="100%"
//               height="100%"
//             >
//               <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
//             </svg>
//           ),
//           title: '보증금과 집세비',
//           description: '신혼 생활을 위한 준비',
//         },
//         {
//           id: 'wedding_hall',
//           icon: (
//             <svg
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="100%"
//               height="100%"
//             >
//               <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
//             </svg>
//           ),
//           title: '웨딩홀',
//           description: '웨딩 홀을 섭외 중이신가요',
//         },
//         {
//           id: 'studio',
//           icon: (
//             <svg
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="100%"
//               height="100%"
//             >
//               <path d="M9 2l1 2h4l1-2h2v1.5L17.5 4c1.38 0 2.5 1.12 2.5 2.5v12c0 1.38-1.12 2.5-2.5 2.5h-11C5.12 21 4 19.88 4 18.5v-12C4 5.12 5.12 4 6.5 4L7 3.5V2h2zm3 5.5c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
//             </svg>
//           ),
//           title: '스튜디오',
//           description: '웨딩 촬영을 준비하신가요',
//         },
//       ],
//     },
//   ];

//   // 선택 처리
//   const handleOptionSelect = (optionId: string) => {
//     if (currentStep === 0) {
//       setSelectedOptions((prev) => (prev[0] === optionId ? [] : [optionId])); // 단일
//     } else {
//       setSelectedOptions((prev) =>
//         prev.includes(optionId)
//           ? prev.filter((id) => id !== optionId)
//           : [...prev, optionId],
//       ); // 다중
//     }
//   };

//   // 내비게이션
//   const handleNext = () => {
//     if (currentStep === 0) {
//       if (selectedOptions[0]) setSelectedTheme(selectedOptions[0]);
//       setCurrentStep(1);
//       setSelectedOptions([]);
//       return;
//     }
//     setSelectedCategories(selectedOptions);
//     setSignupOpen(true);
//   };

//   const handleBack = () => {
//     if (currentStep === 1) {
//       setCurrentStep(0);
//       setSelectedOptions(selectedTheme ? [selectedTheme] : []);
//     }
//   };

//   // 회원가입 페이지에 전달할 페이로드
//   const themeMap: Record<string, string> = {
//     bright_day: '밝은 톤',
//     dark_night: '어두운 톤',
//     outdoor_wedding: '야외 웨딩',
//   };
//   const categoryMap: Record<string, string> = {
//     ceremony: '상견례',
//     house: '신혼집',
//     budget: '보증금과 집세비',
//     wedding_hall: '웨딩홀',
//     studio: '스튜디오',
//   };

//   const payload = useMemo(
//     () => ({
//       theme: selectedTheme,
//       categories: selectedCategories,
//       themeLabel: selectedTheme ? themeMap[selectedTheme] : undefined,
//       categoriesLabel: selectedCategories
//         .map((c) => categoryMap[c])
//         .filter(Boolean)
//         .join(', '),
//     }),
//     [selectedTheme, selectedCategories],
//   );

//   const goSignup = () => {
//     try {
//       sessionStorage.setItem('signup_pref', JSON.stringify(payload));
//     } catch (e) {
//       if (import.meta.env.DEV) console.warn('sessionStorage 백업 실패:', e);
//     }
//     navigate('/signup', { state: payload });
//     onComplete?.();
//   };

//   const currentStepData = steps[currentStep];

//   // 렌더
//   return (
//     <div className="min-h-screen bg-[#FBF7EF] [font-family:Georgia,serif] text-amber-900">
//       <div className="px-4 py-8">
//         <div className="mx-auto max-w-[1100px]">
//           {/* ✅ 상단 로그인 유도 텍스트 (가운데 정렬) */}
//           <div className="w-full flex justify-center mb-4">
//             <button
//               type="button"
//               onClick={() => setLoginOpen(true)}
//               className="text-sm underline decoration-amber-700/40 hover:decoration-amber-700 hover:text-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-700/40 rounded px-2 py-1"
//             >
//               이미 계정이 있으신가요?{' '}
//               <span className="font-semibold">로그인</span>
//             </button>
//           </div>

//           <CheckHeader currentStep={currentStep} />

//           <div className="w-full flex justify-center">
//             <div className="w-full max-w-[1400px]">
//               <div className="w-full flex justify-center mb-8">
//                 {currentStepData.type === 'cards' ? (
//                   <div className="flex gap-8 flex-wrap justify-center">
//                     {currentStepData.options.map((option) => {
//                       const isSelected = selectedOptions.includes(option.id);
//                       return (
//                         <div
//                           key={option.id}
//                           onClick={() => handleOptionSelect(option.id)}
//                           className={`cursor-pointer transition-all duration-300 ${
//                             isSelected
//                               ? 'scale-105 opacity-100'
//                               : 'scale-100 opacity-90'
//                           }`}
//                         >
//                           <ChecklistCard
//                             title={option.title}
//                             description={option.description ?? ''}
//                             icon={option.icon}
//                           />
//                         </div>
//                       );
//                     })}
//                   </div>
//                 ) : (
//                   <ChoiceCard
//                     maxWidthClass="max-w-[900px]"
//                     options={currentStepData.options.map((option) => ({
//                       icon: option.icon,
//                       title: option.title,
//                       description: option.description,
//                       selected: selectedOptions.includes(option.id),
//                       onClick: () => handleOptionSelect(option.id),
//                       hoverClass: 'border-amber-500/40',
//                       iconBgClass: 'bg-gray-100',
//                       bgColor: 'bg-white',
//                       hoverColor: 'hover:bg-amber-50',
//                       iconBgColor: 'bg-gray-100',
//                     }))}
//                   />
//                 )}
//               </div>

//               <div className="w-full flex justify-center">
//                 <div className="flex w-full max-w-[520px] items-center justify-center gap-3">
//                   {currentStep > 0 && (
//                     <BackButton onClick={handleBack} size="md" />
//                   )}

//                   <PassButton
//                     onClick={handleNext}
//                     disabled={selectedOptions.length === 0}
//                     size="md" // ← 크기 더 키우기 (sm/md/lg/xl)
//                     color="rose" // ← 색상 변경: "gold" | "emerald" | "rose" | "slate"
//                     // ← 가로폭 꽉 차게 + max-w(400px)까지
//                     // className="flex-1"  // 두 버튼을 같은 줄에서 비율로 나누고 싶으면 사용
//                   >
//                     {currentStep === 0 ? '다음' : '완료'}
//                   </PassButton>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* 리모컨은 1단계에서만 노출 */}
//         {currentStep === 0 && (
//           <PreviewRemote
//             title="테마 체험"
//             items={[
//               {
//                 id: 'bright_day',
//                 label: '밝은 홀',
//                 onClick: () => openPreview('bright_day'),
//               },
//               {
//                 id: 'dark_night',
//                 label: '어두운 홀',
//                 onClick: () => openPreview('dark_night'),
//               },
//               {
//                 id: 'outdoor_wedding',
//                 label: '야외 웨딩',
//                 onClick: () => openPreview('outdoor_wedding'),
//               },
//             ]}
//           />
//         )}

//         {/* 이미지 모달 */}
//         <ModalGallery
//           open={previewOpen}
//           title={
//             previewTheme === 'bright_day'
//               ? '밝은 홀 예시'
//               : previewTheme === 'dark_night'
//               ? '어두운 홀 예시'
//               : '야외 웨딩 예시'
//           }
//           images={images}
//           index={previewIndex}
//           onClose={() => setPreviewOpen(false)}
//           onPrev={handlePrevImage}
//           onNext={handleNextImage}
//         />

//         {/* 회원가입 유도 모달 */}
//         <SignupPromptModal
//           open={signupOpen}
//           onClose={() => setSignupOpen(false)}
//           onConfirm={goSignup}
//           themeLabel={payload.themeLabel}
//           categoriesLabel={payload.categoriesLabel}
//         />
//       </div>

//       {/* ✅ 로그인 모달 */}
//       {loginOpen && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           className="fixed inset-0 z-[100] flex items-center justify-center p-4"
//         >
//           <div
//             className="absolute inset-0 bg-black/40"
//             onClick={() => setLoginOpen(false)}
//             aria-hidden="true"
//           />
//           <div className="relative w-full max-w-md rounded-xl bg-white shadow-xl p-6">
//             <button
//               onClick={() => setLoginOpen(false)}
//               aria-label="닫기"
//               className="absolute top-3 right-3 rounded-full p-1 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-700/40"
//             >
//               <svg
//                 viewBox="0 0 24 24"
//                 width="20"
//                 height="20"
//                 fill="currentColor"
//                 aria-hidden="true"
//               >
//                 <path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.9 4.89a1 1 0 1 0 1.41 1.42L12 13.41l4.89 4.9a1 1 0 0 0 1.42-1.41L13.41 12l4.9-4.89a1 1 0 0 0-.01-1.4z" />
//               </svg>
//             </button>

//             {/* LoginForm은 프로젝트에 이미 존재하므로 그대로 렌더링 */}
//             <LoginForm
//               isOpen={loginOpen}
//               onClose={() => setLoginOpen(false)}
//               onLogin={handleLogin}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Checklist;


// pages/Checklist.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import ChecklistCard from '../components/card/ChecklistCard';
import ChoiceCard from '../components/card/ChoiceCard';
import PassButton from '../components/button/PassButton';
import BackButton from '../components/button/BackButton';
import CheckHeader from '../components/common/CheckHeader';
import PreviewRemote from '../components/common/PreviewRemote';
import ModalGallery from '../components/modal/ModalGallery';
import SignupPromptModal from '../components/modal/SignupPromptModal';
import LoginForm from '../components/auth/LoginForm';
import { useAuth } from '../contexts/AuthContext';
import { saveTheme, saveChecklistData, getTheme, getChecklistData } from '../utils/checklistStorage';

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

// bright_day | dark_night | outdoor_wedding  →  bright | dark | outdoor
const idToVariant = (id: string): 'bright' | 'dark' | 'outdoor' => {
  if (id === 'dark_night') return 'dark';
  if (id === 'outdoor_wedding') return 'outdoor';
  return 'bright';
};

const Checklist: React.FC<ChecklistProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const { login } = useAuth();

  // 진행 스텝
  const [currentStep, setCurrentStep] = useState(0);

  // 화면에서 임시 하이라이트되는 선택(스텝 이동 시 초기화)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  // 스텝별 최종 선택값
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null); // step0: 단일
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]); // step1: 다중 (number[]로 변경)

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
        '/coupleImg/couple_img_1.jpg',
        '/coupleImg/couple_img_2.jpg',
      ],
      dark_night: ['/coupleImg/dark_1.jpg', '/coupleImg/dark_2.jpg'],
      outdoor_wedding: ['/coupleImg/outdoor_1.jpg', '/coupleImg/outdoor_2.jpg'],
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
      type: 'choice',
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
    
    const selectedCategoryNumbers = selectedOptions.map(id => categoryMap[id]).filter(Boolean);
    setSelectedCategories(selectedCategoryNumbers);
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
      <div className="px-4 py-8">
        <div className="mx-auto max-w-[1100px]">
          {/* ✅ 상단 로그인 유도 텍스트 (가운데 정렬) */}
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

        {/* 회원가입 유도 모달 */}
        <SignupPromptModal
          open={signupOpen}
          onClose={() => setSignupOpen(false)}
          onConfirm={goSignup}
          themeLabel={selectedTheme}
          categoriesLabel={selectedCategories.join(', ')}
        />
      </div>

      {/* ✅ 로그인 모달 */}
      {loginOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setLoginOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-md rounded-xl bg-white shadow-xl p-6">
            <button
              onClick={() => setLoginOpen(false)}
              aria-label="닫기"
              className="absolute top-3 right-3 rounded-full p-1 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-700/40"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.9 4.89a1 1 0 1 0 1.41 1.42L12 13.41l4.89 4.9a1 1 0 0 0 1.42-1.41L13.41 12l4.9-4.89a1 1 0 0 0-.01-1.4z" />
              </svg>
            </button>

            {/* LoginForm은 프로젝트에 이미 존재하므로 그대로 렌더링 */}
            <LoginForm
              isOpen={loginOpen}
              onClose={() => setLoginOpen(false)}
              onLogin={handleLogin}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Checklist;