import { type KeyboardEvent } from 'react';

type ChecklistCardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  onSelect?: () => void;
  isSelected?: boolean;
};

const ChecklistCard = ({
  title,
  description,
  icon,
  onSelect,
  isSelected = false,
}: ChecklistCardProps) => {
  const toggle = () => {
    onSelect?.();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  const selected = isSelected;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={toggle}
      onKeyDown={onKeyDown}
      className="group cursor-pointer transition-all duration-300 ease-out"
      style={{
        width: '280px',
        height: '380px',
      }}
    >
      <div
        className="relative w-full h-full transition-all duration-300 overflow-hidden"
        style={{
          backgroundColor: selected ? '#f8f9fa' : '#ffffff',
          border: selected ? '2px solid #000000' : '1px solid #e5e7eb',
          borderRadius: '4px',
        }}
      >
        {/* 상단 아이콘 영역 */}
        <div className="flex justify-center pt-12 pb-8">
          <div
            className="w-16 h-16 flex items-center justify-center transition-all duration-300"
            style={{
              backgroundColor: selected ? '#000000' : '#f3f4f6',
              borderRadius: '50%',
            }}
          >
            <div
              className="w-8 h-8 transition-colors duration-300"
              style={{
                color: selected ? '#ffffff' : '#6b7280',
              }}
            >
              {icon}
            </div>
          </div>
        </div>

        {/* 컨텐츠 영역 */}
        <div className="px-8 pb-8">
          {/* 제목 */}
          <h3
            className="text-xl font-light text-center mb-6 leading-tight"
            style={{
              color: selected ? '#000000' : '#1f2937',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.01em',
            }}
          >
            {title}
          </h3>

          {/* 설명 */}
          <p
            className="text-sm text-center leading-relaxed"
            style={{
              color: selected ? '#374151' : '#6b7280',
              lineHeight: '1.6',
              fontWeight: '400',
            }}
          >
            {description}
          </p>
        </div>

        {/* 하단 선택 인디케이터 */}
        <div className="absolute bottom-0 left-0 right-0 h-1">
          <div
            className="h-full transition-all duration-300"
            style={{
              backgroundColor: selected ? '#000000' : 'transparent',
              width: selected ? '100%' : '0%',
            }}
          />
        </div>

        {/* 선택 상태 체크마크 */}
        {selected && (
          <div
            className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center"
            style={{
              backgroundColor: '#000000',
              borderRadius: '50%',
            }}
          >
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
              <polyline points="20,6 9,17 4,12"></polyline>
            </svg>
          </div>
        )}

        {/* 호버 효과 */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.05) 100%)',
          }}
        />
      </div>
    </div>
  );
};

export default ChecklistCard;
