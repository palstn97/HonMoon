import React, { type KeyboardEvent } from 'react';
import clsx from 'clsx';

interface ChecklistCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onSelect?: () => void;
  isSelected?: boolean;
  className?: string;
}

const ChecklistCard = ({
  title,
  description,
  icon,
  onSelect,
  isSelected = false,
  className,
}: ChecklistCardProps) => {
  const toggle = () => onSelect?.();

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={toggle}
      onKeyDown={onKeyDown}
      className={clsx(
        'group relative w-[280px] h-[380px] cursor-pointer outline-none transition duration-300 p-6 bg-gray-50 border-2 border-black rounded',
        className,
      )}
    >
      {/* 아이콘 */}
      <div className="flex justify-center pt-8 pb-6">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-black">
          <div className="w-8 h-8 text-white">{icon}</div>
        </div>
      </div>

      {/* 텍스트 */}
      <div className="px-8 pb-8 text-center">
        <h3 className="mb-6 text-xl font-light leading-tight tracking-tight text-black">
          {title}
        </h3>
        <p className="text-sm leading-relaxed font-normal text-gray-700">
          {description}
        </p>
      </div>

      {/* 하단 밑줄 */}
      <div className="absolute bottom-0 left-0 right-0 h-1">
        <div className="h-full transition-all duration-300 bg-black w-full" />
      </div>

      {/* 선택되었을 때 체크 아이콘 */}
      {isSelected && (
        <div className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center bg-black rounded-full">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20,6 9,17 4,12" />
          </svg>
        </div>
      )}

      {/* 호버 그라디언트 효과 */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-black/5 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
};

export default ChecklistCard;
