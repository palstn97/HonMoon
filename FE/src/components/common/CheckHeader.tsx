// components/common/CheckHeader.tsx
import React, { useState, useEffect } from 'react';
import clsx from 'clsx';

interface CheckHeaderProps {
  currentStep?: number;   // 0-based
  title?: string;         // 전달 시 이 값이 우선
  subtitle?: string;      // 전달 시 이 값이 우선
}

const CheckHeader = ({
  currentStep = 0,
  title,
  subtitle,
}: CheckHeaderProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // 컴포넌트 마운트 후 애니메이션 트리거
    const timer = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(timer);
  }, [currentStep]); // currentStep이 변경될 때마다 애니메이션 재실행

  // 디자인 토큰 (CSS 변수 사용)
  const primary500 = 'var(--color-primary-500, #DAA520)';
  const text800 = 'var(--color-text, var(--color-neutral-800, #2D2D2D))';
  const textSecondary = 'var(--color-text-secondary, var(--color-neutral-600, #666666))';
  const neutralLight = 'var(--color-neutral-300, rgba(218, 165, 32, 0.3))';
  const neutralMuted = 'var(--color-neutral-400, rgba(139, 69, 19, 0.6))';

  // 단계별 기본 문구
  const defaultTitle = '결혼 준비, 어떤 것이 필요하신가요?';
  const stepSubtitles: string[] = [
    '원하는 웨딩홀 스타일과 분위기를 선택해 주세요.',
    '어떤 카테고리를 관리하고 싶나요?',
  ];

  // 최종 표시 문구 (부모가 넘긴 값 > 단계 기본값)
  const headerTitle = title ?? defaultTitle;
  const headerSubtitle = subtitle ?? (stepSubtitles[currentStep] ?? stepSubtitles[0]);

  const step1Active = currentStep >= 0;
  const step2Active = currentStep >= 1;

  return (
    <div className="relative z-10 flex flex-col items-center text-center px-8 pt-32 pb-16 bg-transparent">
      <div className="w-full max-w-[900px]">
        {/* 타이틀 */}
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.2s' }}
        >
          <h1
            className="
              font-light mb-14 [font-family:Georgia,serif]
              text-[2.75rem] leading-[1.1] tracking-[0.02em]
              [text-shadow:0_2px_4px_rgba(139,69,19,0.1)]
              text-[color:var(--color-text,_var(--color-neutral-800,_#2D2D2D))]
            "
            style={{ color: text800 }}
          >
            {headerTitle.includes('어떤 것이') ? (
              <>
                결혼 준비,{' '}
                <span className="text-[color:var(--color-primary-500,#DAA520)]">
                  어떤 것이 필요하신가요?
                </span>
              </>
            ) : (
              headerTitle
            )}
          </h1>
        </div>

        {/* 서브타이틀 */}
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.4s' }}
        >
          <p
            className="mb-20 text-[1.05rem] leading-relaxed font-normal [font-family:Georgia,serif]
                       text-[color:var(--color-text-secondary,_var(--color-neutral-600,_#666666))]"
            style={{ color: textSecondary }}
          >
            {headerSubtitle}
          </p>
        </div>

        {/* 스텝 인디케이터 */}
        <div
          className={`flex items-center justify-center gap-12 transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.6s' }}
        >
          {/* 스텝 1 */}
          <div className="flex items-center gap-4">
            <div
              className={clsx(
                'w-[30px] h-[30px] rounded-full flex items-center justify-center font-semibold border-2 transition-all duration-300',
                step1Active
                  ? 'text-white'
                  : 'text-[color:var(--color-neutral-400,rgba(139,69,19,0.6))]'
              )}
              style={{
                backgroundColor: step1Active ? primary500 : 'white',
                borderColor: step1Active ? primary500 : neutralLight,
              }}
            >
              1
            </div>
            <span
              className="font-medium ml-2 mr-2 transition-colors duration-300 [font-family:Georgia,serif]"
              style={{ color: step1Active ? primary500 : neutralMuted, fontSize: '16px' }}
            >
              테마 선택
            </span>
          </div>

          {/* 연결선 */}
          <div
            className="w-[60px] h-[2px] transition-colors duration-300"
            style={{ backgroundColor: step2Active ? primary500 : neutralLight }}
          />

          {/* 스텝 2 */}
          <div className="flex items-center gap-4">
            <div
              className={clsx(
                'w-[30px] h-[30px] rounded-full flex items-center justify-center font-semibold border-2 transition-all duration-300',
                step2Active
                  ? 'text-white'
                  : 'text-[color:var(--color-neutral-400,rgba(139,69,19,0.6))]'
              )}
              style={{
                backgroundColor: step2Active ? primary500 : 'white',
                borderColor: step2Active ? primary500 : neutralLight,
              }}
            >
              2
            </div>
            <span
              className="font-medium ml-2 transition-colors duration-300 [font-family:Georgia,serif]"
              style={{ color: step2Active ? primary500 : neutralMuted, fontSize: '16px' }}
            >
              카테고리 선택
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckHeader;
