// components/card/ChoiceCard.tsx
import React from 'react';
import clsx from 'clsx';

export type ChoiceOption = {
  icon: React.ReactNode;
  title: string;
  description?: string;
  onClick?: () => void;

  /** Tailwind 기반 커스터마이징 */
  selected?: boolean;
  className?: string;
  hoverClass?: string;
  iconBgClass?: string;
};

export type ChoiceCardProps = {
  title?: string;
  subtitle?: string;
  centerIcon?: React.ReactNode;

  /** 카드 최대 너비 Tailwind 클래스 (ex. 'max-w-[840px]') */
  maxWidthClass?: string;

  options: ChoiceOption[];

  bottomButton?: {
    text: string;
    onClick: () => void;
    className?: string;
  };
};

const baseWrapper = 'w-full flex justify-center';
const baseCard =
  'bg-white shadow-lg p-4 border border-gray-200 rounded-xl w-full';
const baseHeader = 'text-center mb-4';
const baseCenterIconOuter =
  'w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-gray-100';
const baseCenterIconInner = 'w-12 h-12';
const baseTitle = 'text-[18px] font-bold text-gray-900 mb-2';
const baseSubtitle = 'text-[14px] text-gray-600 m-0';

/** ✅ 반응형 그리드: 모바일 1열 → sm 2열 → lg 3열
 *  min-w-0: 내부 요소가 축소될 수 있게 허용 (overflow 방지)
 */
const baseOptionsGrid =
  'grid gap-6 mt-10 mb-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 min-w-0';

/** ✅ 카드 폭을 고정하지 않고 w-full
 *  - 모바일: 가로 꽉찬 한 줄
 *  - sm 이상: 그리드가 폭을 나눔
 *  - min-w-0: 그리드 셀 축소 허용
 */
const baseOptionItem =
  'min-w-0 w-full cursor-pointer rounded-xl border transition-all duration-200 px-5 py-6 text-center bg-white/90 border-gray-200 hover:-translate-y-2 hover:shadow-xl';

const selectedItem = 'bg-amber-50/90 border-amber-500/40 shadow-2xl';
const unselectedItem =
  'bg-white/90 border-amber-900/15 shadow-[0_8px_25px_rgba(16,24,40,0.04)]';
const iconBox = 'w-5 h-5';
const baseBottom = 'flex justify-center mt-9 mb-5';
const baseButton =
  'rounded-lg px-6 py-3 text-[14px] font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2';

const ChoiceCard: React.FC<ChoiceCardProps> = ({
  title,
  subtitle,
  centerIcon,
  maxWidthClass = 'max-w-[840px]',
  options,
  bottomButton,
}) => {
  return (
    <div className={baseWrapper}>
      <div className={clsx(baseCard, maxWidthClass)}>
        {(title || subtitle || centerIcon) && (
          <div className={baseHeader}>
            {centerIcon && (
              <div className={baseCenterIconOuter}>
                <div className={baseCenterIconInner}>{centerIcon}</div>
              </div>
            )}
            {title && <h2 className={baseTitle}>{title}</h2>}
            {subtitle && <p className={baseSubtitle}>{subtitle}</p>}
          </div>
        )}

        <div className={baseOptionsGrid}>
          {options.map((opt, idx) => (
            <div
              key={idx}
              onClick={opt.onClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  opt.onClick?.();
                }
              }}
              className={clsx(
                baseOptionItem,
                opt.selected ? selectedItem : unselectedItem,
                opt.className,
                opt.hoverClass && `hover:${opt.hoverClass}`
              )}
            >
              <div className="flex flex-col items-center text-center gap-1.5">
                <div
                  className={clsx(
                    'w-12 h-12 rounded-lg flex items-center justify-center bg-gray-100',
                    opt.iconBgClass
                  )}
                >
                  <div className={iconBox}>{opt.icon}</div>
                </div>

                <h3 className="font-medium text-gray-900 text-[12px] m-0 mt-1">
                  {opt.title}
                </h3>

                {opt.description && (
                  <p className="text-[12px] text-gray-500 m-0">
                    {opt.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {bottomButton && (
          <div className={baseBottom}>
            <button
              type="button"
              onClick={bottomButton.onClick}
              className={clsx(
                baseButton,
                bottomButton.className ??
                  'bg-amber-600 text-white hover:bg-amber-700 focus:ring-amber-600'
              )}
            >
              {bottomButton.text}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChoiceCard;
