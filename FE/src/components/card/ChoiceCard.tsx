import React from 'react';
import clsx from 'clsx';

type ChoiceOption = {
  icon: React.ReactNode;
  title: string;
  description?: string;

  /** 상태/동작 */
  selected?: boolean;
  onClick?: () => void;

  /** 기존 커스터마이즈 - 계속 지원 */
  hoverClass?: string;
  iconBgClass?: string;

  bgColor?: string;
  hoverColor?: string;
  iconBgColor?: string;
  style?: React.CSSProperties;
  hoverStyle?: React.CSSProperties;

  /** (선택) 톤: 카드 무드만 바꿔줌 */
  tone?: 'amber' | 'slate' | 'emerald';
};

type ChoiceCardProps = {
  title?: string;
  subtitle?: string;
  centerIcon?: React.ReactNode;

  maxWidthClass?: string;
  width?: string;

  options: ChoiceOption[];

  bottomButton?: {
    text: string;
    onClick: () => void;
    style?: React.CSSProperties;
    className?: string;
    disabled?: boolean;
  };
};

const TONE = {
  amber: {
    ring: 'ring-amber-400/50',
    ringActive: 'ring-amber-500/70',
    borderActive: 'border-amber-400/60',
    text: 'text-amber-900',
    desc: 'text-amber-700/80',
    badgeBg: 'bg-amber-500',
    badgeText: 'text-amber-50',
    shadowActive: 'shadow-[0_12px_28px_rgba(245,158,11,0.22)]',
    edge: 'from-amber-200/40 to-transparent',
    tint: 'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(253,244,215,0.55),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(255,234,167,0.35),transparent)]',
  },
  slate: {
    ring: 'ring-zinc-400/45',
    ringActive: 'ring-zinc-500/60',
    borderActive: 'border-zinc-400/60',
    text: 'text-zinc-900',
    desc: 'text-zinc-600',
    badgeBg: 'bg-zinc-800',
    badgeText: 'text-white',
    shadowActive: 'shadow-[0_12px_28px_rgba(24,24,27,0.22)]',
    edge: 'from-zinc-300/30 to-transparent',
    tint: 'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(230,230,230,0.45),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(200,200,200,0.3),transparent)]',
  },
  emerald: {
    ring: 'ring-emerald-400/45',
    ringActive: 'ring-emerald-500/70',
    borderActive: 'border-emerald-400/60',
    text: 'text-stone-900',
    desc: 'text-stone-600',
    badgeBg: 'bg-emerald-600',
    badgeText: 'text-emerald-50',
    shadowActive: 'shadow-[0_12px_28px_rgba(16,185,129,0.22)]',
    edge: 'from-emerald-200/40 to-transparent',
    tint: 'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(214,247,226,0.5),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(172,230,198,0.35),transparent)]',
  },
} as const;

const ChoiceCard: React.FC<ChoiceCardProps> = ({
  title,
  subtitle,
  centerIcon,
  maxWidthClass,
  width = '100%',
  options,
  bottomButton,
}) => {
  return (
    <div
      className="relative z-[1] flex flex-col items-center text-center"
      style={{ width }}
    >
      <div
        className={clsx(
          'rounded-2xl border border-black/5 bg-white/70 backdrop-blur',
          'shadow-[0_6px_20px_rgba(0,0,0,0.06)] p-6',
          maxWidthClass,
        )}
        style={{ width: width || '900px' }}
      >
        {(title || subtitle || centerIcon) && (
          <div className="text-center mb-4">
            {centerIcon && (
              // ▶ 고정폭 캡슐 → 반응형 컨테이너(겹침 방지)
              <div className="w-full max-w-[70px] sm:max-w-[70px] md:max-w-[70px] lg:max-w-[70px] mx-auto mb-4">
                <div className=" aspect-[1/1] rounded-full grid place-items-center bg-white shadow border border-black/5">
                  <div className="w-3/5 h-3/5">{centerIcon}</div>
                </div>
              </div>
            )}
            {title && (
              <h2 className="text-lg font-semibold text-stone-900 mb-1">
                {title}
              </h2>
            )}
            {subtitle && <p className="text-sm text-stone-600">{subtitle}</p>}
          </div>
        )}

        {/* 옵션 카드 그리드: 1열 → sm 2열 → lg 3열 */}
        <div className="mt-8 mb-6 grid gap-6 grid-cols-1 sm:grid-cols-2 place-items-stretch">
          {options.map((option, idx) => {
            const tone = TONE[option.tone ?? 'amber'];
            const selected = !!option.selected;

            // 미선택 기본 팔레트
            const neutral = {
              ring: 'ring-stone-300/40',
              text: 'text-stone-700',
              desc: 'text-stone-500',
              border: 'border-stone-900/10',
            };

            const baseStyle: React.CSSProperties = {
              background: option.bgColor ?? undefined,
              ...(option.style || {}),
            };
            const hoverStyle: React.CSSProperties = {
              background: option.hoverColor,
              ...(option.hoverStyle || {}),
            };

            return (
              <div
                key={idx}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                onClick={option.onClick}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    option.onClick?.();
                  }
                }}
                // ▼ 고정 크기 제거: w-full + min-h 로 안전하게 확장
                className={clsx(
                  'group relative min-w-[300px] min-h-[300px] cursor-pointer select-none',
                  'rounded-2xl bg-white/70 supports-[backdrop-filter]:bg-white/60',
                  'border shadow-[0_6px_20px_rgba(0,0,0,0.06)]',
                  'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]',
                  'focus-visible:outline-none focus-visible:ring-2',
                  selected ? tone.ringActive : neutral.ring,
                  selected ? tone.borderActive : neutral.border,
                  selected && tone.shadowActive,
                  selected && 'ring-2',
                  option.hoverClass,
                )}
                style={baseStyle}
                onMouseEnter={(e) => {
                  if (option.hoverClass || !option.hoverColor) return;
                  Object.assign(e.currentTarget.style, hoverStyle);
                }}
                onMouseLeave={(e) => {
                  if (option.hoverClass || !option.hoverColor) return;
                  Object.assign(e.currentTarget.style, baseStyle);
                }}
              >
                {/* edge lighting */}
                <div
                  aria-hidden
                  className={clsx(
                    'pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b',
                    selected ? tone.edge : 'from-transparent to-transparent',
                  )}
                />

                {/* 내용 */}
                <div className="relative z-[1] h-full flex flex-col items-center justify-center px-5 py-4 text-center">
                  {/* 아이콘 캡슐 */}
                  <div className="mb-3">
                    <div
                      className={clsx(
                        'relative aspect-square w-16 rounded-xl grid place-items-center overflow-hidden',
                        'bg-white/60 border shadow-sm',
                        selected ? tone.borderActive : 'border-black/10',
                        option.iconBgClass,
                      )}
                      style={{
                        background: option.iconBgClass
                          ? undefined
                          : option.iconBgColor ?? undefined,
                      }}
                    >
                      <div
                        className="
                          pointer-events-none flex items-center justify-center
                          C max-h-[70%]
                          [&>*]:max-w-full [&>*]:max-h-full
                          [&>svg]:w-full [&>svg]:h-full
                          [&>img]:w-full [&>img]:h-full [&>img]:object-contain
                        "
                        aria-hidden
                      >
                        {option.icon}
                      </div>
                    </div>
                  </div>

                  {/* 텍스트 */}
                  <h3
                    className={clsx(
                      'text-[15px] font-semibold',
                      selected ? tone.text : neutral.text,
                    )}
                  >
                    {option.title}
                  </h3>
                  {option.description && (
                    <p
                      className={clsx(
                        'mt-1 text-[12px] leading-relaxed',
                        selected ? tone.desc : neutral.desc,
                      )}
                    >
                      {option.description}
                    </p>
                  )}
                </div>

                {/* 선택 배지 */}
                {selected && (
                  <div
                    className={clsx(
                      'absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium shadow',
                      tone.badgeBg,
                      tone.badgeText,
                    )}
                  >
                    선택됨
                  </div>
                )}

                {/* 선택 시 틴트 */}
                <div
                  aria-hidden
                  className={clsx(
                    'pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300',
                    selected ? tone.tint : '',
                    selected ? 'opacity-100' : 'opacity-0',
                  )}
                />
              </div>
            );
          })}
        </div>

        {bottomButton && (
          <div className="flex justify-center mt-8 mb-4">
            <button
              onClick={bottomButton.onClick}
              disabled={bottomButton.disabled}
              className={clsx(
                'rounded-xl px-6 py-3 text-sm font-medium transition-all',
                'bg-slate-900 text-white hover:scale-[1.02] active:scale-[0.98] hover:shadow-md',
                'focus:outline-none focus:ring-2 focus:ring-slate-300',
                bottomButton.className,
              )}
              style={bottomButton.style}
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
