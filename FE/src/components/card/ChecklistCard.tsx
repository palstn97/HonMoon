// components/card/ChecklistCard.tsx
import React, { type KeyboardEvent } from 'react';
import clsx from 'clsx';

type Variant = 'bright' | 'dark' | 'outdoor';

type VariantStyle = {
  ring: string; // 기본 포커스 링
  edge: string; // 카드 가장자리 그라데이션
  accentText: string; // 제목 톤
  desc: string; // 본문 톤
  bg: string; // 은은한 패턴 배경
  // ▼ 선택 상태 전용
  ringActive: string;
  borderActive: string;
  badgeBg: string;
  badgeText: string;
  shadowActive: string;
};

interface ChecklistCardProps {
  title: string;
  description: string;
  media?: React.ReactNode; // 상단 미디어(이미지/이모지)
  onSelect?: () => void;
  isSelected?: boolean;
  className?: string;
  variant?: Variant; // 카드 무드 스킨
  subItems?: string[];
}

const VARIANT_STYLE: Record<Variant, VariantStyle> = {
  bright: {
    ring: 'ring-amber-400/50',
    edge: 'from-amber-200/40 to-transparent',
    accentText: 'text-stone-900',
    desc: 'text-stone-600',
    bg: 'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(253,244,215,0.6),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(255,234,167,0.35),transparent)]',
    ringActive: 'ring-amber-500/70',
    borderActive: 'border-amber-400/60',
    badgeBg: 'bg-amber-500',
    badgeText: 'text-amber-50',
    shadowActive: 'shadow-[0_12px_28px_rgba(245,158,11,0.25)]',
  },
  dark: {
    ring: 'ring-zinc-500/40',
    edge: 'from-zinc-300/30 to-transparent',
    accentText: 'text-zinc-900',
    desc: 'text-zinc-600',
    bg: 'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(230,230,230,0.45),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(200,200,200,0.3),transparent)]',
    ringActive: 'ring-zinc-500/60',
    borderActive: 'border-zinc-400/60',
    badgeBg: 'bg-zinc-800',
    badgeText: 'text-white',
    shadowActive: 'shadow-[0_12px_28px_rgba(24,24,27,0.25)]',
  },
  outdoor: {
    ring: 'ring-emerald-400/45',
    edge: 'from-emerald-200/40 to-transparent',
    accentText: 'text-stone-900',
    desc: 'text-stone-600',
    bg: 'bg-[radial-gradient(1200px_400px_at_0%_-10%,rgba(214,247,226,0.5),transparent),radial-gradient(800px_300px_at_100%_110%,rgba(172,230,198,0.35),transparent)]',
    ringActive: 'ring-emerald-500/70',
    borderActive: 'border-emerald-400/60',
    badgeBg: 'bg-emerald-600',
    badgeText: 'text-emerald-50',
    shadowActive: 'shadow-[0_12px_28px_rgba(16,185,129,0.25)]',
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
        // 경계/그림자(기본)
        'border border-stone-900/10 shadow-[0_6px_20px_rgba(0,0,0,0.06)]',
        // hover/active 애니메이션
        'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]',
        // 포커스/선택 링
        'focus-visible:outline-none focus-visible:ring-2',
        isSelected ? v.ringActive : v.ring, // ✅ 선택 시 테마별 링 색
        isSelected && v.borderActive, // ✅ 선택 시 테마별 보더
        isSelected && v.shadowActive, // ✅ 선택 시 테마별 섀도
        isSelected && 'ring-2', // ✅ 선택 상태에서도 링 두께 유지
        className,
      )}
    >
      {/* subtle edge lighting */}
      <div
        className={clsx(
          'pointer-events-none absolute inset-0 rounded-2xl',
          'bg-gradient-to-b',
          v.edge,
        )}
        aria-hidden
      />

      {/* 콘텐츠 */}
      <div className="relative z-[1] h-full flex flex-col items-center px-6 py-6">
        {/* 상단 미디어 */}
        {media && (
          <div className="mb-4 mt-2">
            <div className="w-16 h-16 grid place-items-center rounded-xl overflow-hidden bg-white/60 border border-black/5 shadow-sm">
              {typeof media === 'string' ? (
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
              v.accentText,
            )}
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {title}
          </h3>
          <p className={clsx('text-[13px] leading-relaxed', v.desc)}>
            {description}
          </p>
        </div>

        {/* 선택 배지: 테마별 색상 */}
        {isSelected && (
          <div
            className={clsx(
              'absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium shadow',
              v.badgeBg, // ✅ 테마별 배경
              v.badgeText, // ✅ 테마별 텍스트
            )}
          >
            선택됨
          </div>
        )}

        {/* 오버레이 틴트: 선택 시 상시, 미선택 시 hover에만 */}
        <div
          className={clsx(
            'pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300',
            v.bg,
            isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100', // ✅
          )}
          aria-hidden
        />
      </div>
    </div>
  );
};

export default ChecklistCard;
