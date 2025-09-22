// components/common/PassButton.tsx
import React from 'react';
import clsx from 'clsx';

type Size = 'sm' | 'md' | 'lg' | 'xl';
type Color = 'gold' | 'indigo' | 'emerald' | 'rose' | 'slate';

interface PassButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  size?: Size;
  color?: Color;
  fullWidth?: boolean; // true면 w-full + max-w 제어
  className?: string; // 외부에서 추가 커스터마이즈
  type?: 'button' | 'submit' | 'reset';
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-base',
  lg: 'h-14 px-6 text-lg',
  xl: 'h-16 px-8 text-xl',
};

const colorClasses: Record<Color, string> = {
  // 기존 골드 그라데이션 느낌
  gold:
    'bg-gradient-to-br from-amber-400 to-amber-600 text-white ' +
    'shadow-[0_8px_25px_rgba(245,158,11,0.35)] ' +
    'hover:from-amber-500 hover:to-amber-700',
  // 선호 색상 몇 가지 프리셋
  indigo:
    'bg-gradient-to-br from-indigo-500 to-violet-600 text-white ' +
    'shadow-[0_8px_25px_rgba(99,102,241,0.35)] ' +
    'hover:from-indigo-600 hover:to-violet-700',
  emerald:
    'bg-gradient-to-br from-emerald-500 to-teal-600 text-white ' +
    'shadow-[0_8px_25px_rgba(16,185,129,0.35)] ' +
    'hover:from-emerald-600 hover:to-teal-700',
  rose:
    'bg-gradient-to-br from-rose-500 to-pink-600 text-white ' +
    'shadow-[0_8px_25px_rgba(244,63,94,0.30)] ' +
    'hover:from-rose-600 hover:to-pink-700',
  // 중립(비강조) 테마
  slate:
    'bg-gradient-to-br from-slate-400 to-slate-500 text-white ' +
    'shadow-[0_8px_25px_rgba(100,116,139,0.25)] ' +
    'hover:from-slate-500 hover:to-slate-600',
};

export const PassButton: React.FC<PassButtonProps> = ({
  onClick,
  disabled = false,
  children,
  size = 'lg', // ← 기본 크기 업! (기존보다 큼)
  color = 'indigo', // ← 기본 색상 변경 (원하면 gold로)
  fullWidth = false,
  className,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'relative inline-flex items-center justify-center rounded-2xl font-semibold',
        'transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:ring-offset-2',
        'cursor-pointer disabled:cursor-not-allowed disabled:opacity-60', // ← 요기!
        sizeClasses[size],
        colorClasses[color],
        !disabled && 'hover:-translate-y-0.5 active:translate-y-0',
        fullWidth ? 'w-full max-w-[400px]' : '',
        className,
      )}
    >
      {children}
    </button>
  );
};
export default PassButton;
