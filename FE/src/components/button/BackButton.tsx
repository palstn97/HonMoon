// BackButton.tsx
import React from 'react';

type BackButtonProps = {
  onClick: () => void;
  disabled?: boolean;
  /** 기본(default) = 텍스트 버튼 / pill = 이미지처럼 세로형 금빛 필 버튼 */
  variant?: 'default' | 'pill';
  /** 긴 버튼 여부 (variant='default'일 때만 의미 있음) */
  fullWidth?: boolean;
  /** 접근성용 라벨 (pill일 때 children을 숨겨도 스크린리더가 읽음) */
  ariaLabel?: string;
  children?: React.ReactNode;
};

const GOLD_BASE =
  'linear-gradient(135deg, rgba(218,165,32,0.9) 0%, rgba(184,134,11,0.9) 100%)';
const GOLD_HOVER =
  'linear-gradient(135deg, rgba(218,165,32,1) 0%, rgba(184,134,11,1) 100%)';

const BackButton: React.FC<BackButtonProps> = ({
  onClick,
  disabled = false,
  variant = 'pill',
  fullWidth = false,
  ariaLabel = '이전',
  children = '이전',
}) => {
  const isPill = variant === 'pill';

  const baseStyle: React.CSSProperties = isPill
    ? {
        // 🔸 이미지와 동일한 세로형 필 버튼 스타일
        width: 16, // 얇은 폭
        height: 48, // PassButton 높이에 맞춤
        borderRadius: 12, // 둥글게
        background: disabled ? 'rgba(156,163,175,0.5)' : GOLD_BASE,
        border: disabled
          ? '1px solid rgba(156,163,175,0.3)'
          : '1px solid rgba(218,165,32,0.3)',
        boxShadow: disabled
          ? // 은은한 주변 글로우
            '0 0 0 10px rgba(156,163,175,0.08), 0 6px 18px rgba(0,0,0,0.08)'
          : '0 0 0 10px rgba(218,165,32,0.08), 0 8px 22px rgba(218,165,32,0.25)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s ease',
        display: 'inline-block',
        outline: 'none',
      }
    : {
        // 기본(텍스트) 버튼 — PassButton과 톤 통일
        position: fullWidth ? 'relative' : 'static',
        zIndex: 1,
        width: fullWidth ? '100%' : '48px',
        maxWidth: fullWidth ? '400px' : '48px',
        height: fullWidth ? 'auto' : '48px',
        padding: fullWidth ? '1.2rem 2rem' : 0,
        borderRadius: 12,
        background: disabled ? 'rgba(156,163,175,0.5)' : GOLD_BASE,
        color: 'white',
        border: disabled
          ? '1px solid rgba(156,163,175,0.3)'
          : '1px solid rgba(218,165,32,0.3)',
        fontSize: fullWidth ? '1.1rem' : 20,
        fontWeight: fullWidth ? 500 : 400,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'Georgia, serif',
        boxShadow: disabled
          ? '0 4px 12px rgba(156,163,175,0.2)'
          : '0 8px 25px rgba(218,165,32,0.3)',
        transition: 'all 0.3s ease',
        outline: 'none',
      };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={baseStyle}
      onMouseEnter={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.background = GOLD_HOVER;
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.background = GOLD_BASE;
      }}
    >

      {!isPill && children}
    </button>
  );
};

export default BackButton;
