// components/common/BackButton.tsx
import React from 'react';
import clsx from 'clsx';

interface BackButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-base',
  lg: 'h-14 px-6 text-lg',
  xl: 'h-16 px-8 text-xl',
};

export const BackButton: React.FC<BackButtonProps> = ({
  onClick,
  disabled = false,
  children = '이전',
  size = 'lg',
  className,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center rounded-2xl font-medium bg-transparent text-slate-600 ',
        'transition-all duration-300 hover:bg-slate-600 hover:text-white hover:border-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:ring-offset-2',
        'cursor-pointer disabled:cursor-not-allowed disabled:opacity-60',
        sizeClasses[size],
        className,
      )}
    >
      {children ?? '이전'}
    </button>
  );
};

export default BackButton;
