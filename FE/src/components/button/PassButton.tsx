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
  // 투명 배경 + 호버 시 컬러
  gold:
    'bg-transparent text-amber-600  ' +
    'hover:bg-amber-600 hover:text-white hover:border-amber-600',
  indigo:
    'bg-transparent text-indigo-600 ' +
    'hover:bg-indigo-600 hover:text-white hover:border-indigo-600',
  emerald:
    'bg-transparent text-emerald-600  ' +
    'hover:bg-emerald-600 hover:text-white hover:border-emerald-600',
  rose:
    'bg-transparent text-rose-600  ' +
    'hover:bg-rose-600 hover:text-white hover:border-rose-600',
  slate:
    'bg-transparent text-slate-600  ' +
    'hover:bg-slate-600 hover:text-white hover:border-slate-600',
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
