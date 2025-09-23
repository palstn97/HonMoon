// components/card/ChecklistCard.tsx
import React, { type KeyboardEvent } from 'react';
import clsx from 'clsx';

type Variant = 'bright' | 'dark' | 'outdoor';

interface ChecklistCardProps {
  title: string;
  description: string;
  /** 상단 미디어: 작은 사진/일러스트/이모지. 주지 않으면 상단 미디어 영역 자체를 생략 */
  media?: React.ReactNode;
  onSelect?: () => void;
  isSelected?: boolean;
  className?: string;
  /** 카드 무드만 살짝 바꾸는 스킨 */
  variant?: Variant;
}

const VARIANT_STYLE: Record<
  Variant,
  {
    ring: string; // focus/selected ring 색
    edge: string; // 가장자리에 살짝 들어갈 gradient 색
    accentText: string; // 제목 색 톤
    desc: string; // 본문색
    bg: string; // 은은한 패턴 배경 (tailwind 임의 스타일)
  }
> = {
  bright: {
    ring: 'ring-amber-400/50',
    edge: 'from-amber-200/40 to-transparent',
    accentText: 'text-stone-900',
    desc: 'text-stone-600',
    bg:
      'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(253,244,215,0.6),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(255,234,167,0.35),transparent)]',
  },
  dark: {
    ring: 'ring-zinc-500/40',
    edge: 'from-zinc-300/30 to-transparent',
    accentText: 'text-zinc-900',
    desc: 'text-zinc-600',
    bg:
      'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(230,230,230,0.45),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(200,200,200,0.3),transparent)]',
  },
  outdoor: {
    ring: 'ring-emerald-400/45',
    edge: 'from-emerald-200/40 to-transparent',
    accentText: 'text-stone-900',
    desc: 'text-stone-600',
    bg:
      'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(214,247,226,0.5),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(172,230,198,0.35),transparent)]',
  },
};

const ChecklistCard = ({
  title,
  description,
  media,
  onSelect,
  isSelected = false,
  className,
  variant = 'bright',
}: ChecklistCardProps) => {
  const toggle = () => onSelect?.();

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  const v = VARIANT_STYLE[variant];

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={toggle}
      onKeyDown={onKeyDown}
      className={clsx(
        // 크기/레이아웃
        'group relative w-[280px] h-[360px] cursor-pointer outline-none select-none',
        // 배경: 페이지 톤과 자연스럽게 섞이는 유리 카드
        'rounded-2xl bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60',
        // 경계/그림자
        'border border-stone-900/10 shadow-[0_6px_20px_rgba(0,0,0,0.06)]',
        // hover/active 애니메이션
        'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]',
        // 포커스/선택 링
        'focus-visible:outline-none focus-visible:ring-2',
        v.ring,
        className
      )}
    >
      {/* subtle edge lighting */}
      <div
        className={clsx(
          'pointer-events-none absolute inset-0 rounded-2xl',
          'bg-gradient-to-b',
          v.edge
        )}
        aria-hidden
      />

      {/* 콘텐츠 */}
      <div className="relative z-[1] h-full flex flex-col items-center px-6 py-6">
        {/* 상단 미디어 (이미지/이모지 등). 주지 않으면 영역 자체가 없음 */}
        {media && (
          <div className="mb-4 mt-2">
            {/* 이미지라면 크기 맞춤, 이모지라면 그대로 */}
            <div className="w-16 h-16 grid place-items-center rounded-xl overflow-hidden bg-white/60 border border-black/5 shadow-sm">
              {typeof media === 'string' ? (
                // string이면 이모지로 가정해서 텍스트 출력
                <span className="text-3xl leading-none">{media}</span>
              ) : (
                media
              )}
            </div>
          </div>
        )}

        {/* 텍스트 */}
        <div className="text-center mt-auto mb-auto">
          <h3
            className={clsx(
              'mb-3 text-[20px] font-semibold tracking-tight',
              v.accentText
            )}
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {title}
          </h3>
          <p
            className={clsx(
              'text-[13px] leading-relaxed',
              v.desc
            )}
          >
            {description}
          </p>
        </div>

        {/* 선택 배지 (우상단) */}
        {isSelected && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/80 text-white px-2 py-1 text-[10px] font-medium shadow">
            선택됨
          </div>
        )}

        {/* hover tint (variant별) */}
        <div
          className={clsx(
            'pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300',
            v.bg
          )}
          aria-hidden
        />
      </div>
    </div>
  );
};

export default ChecklistCard;
