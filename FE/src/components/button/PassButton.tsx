import React from 'react';

interface PassButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  fullWidth?: boolean; // 긴 버튼인지 여부
}

const PassButton: React.FC<PassButtonProps> = ({
  onClick,
  disabled = false,
  children,
  fullWidth = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        position: fullWidth ? 'relative' : 'static',
        zIndex: 1,
        width: fullWidth ? '100%' : '48px',
        maxWidth: fullWidth ? '400px' : '48px',
        height: fullWidth ? 'auto' : '48px',
        padding: fullWidth ? '1.2rem 2rem' : '0',
        borderRadius: fullWidth ? '12px' : '50%',
        background: disabled
          ? 'rgba(156, 163, 175, 0.5)'
          : 'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)',
        color: 'white',
        border: disabled
          ? '1px solid rgba(156, 163, 175, 0.3)'
          : '1px solid rgba(218, 165, 32, 0.3)',
        fontSize: fullWidth ? '1.1rem' : '20px',
        fontWeight: fullWidth ? '500' : '400',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'Georgia, serif',
        boxShadow: disabled
          ? '0 4px 12px rgba(156, 163, 175, 0.2)'
          : '0 8px 25px rgba(218, 165, 32, 0.3)',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.background =
            'linear-gradient(135deg, rgba(218, 165, 32, 1) 0%, rgba(184, 134, 11, 1) 100%)';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.background =
            'linear-gradient(135deg, rgba(218, 165, 32, 0.9) 0%, rgba(184, 134, 11, 0.9) 100%)';
        }
      }}
    >
      {children}
    </button>
  );
};

export default PassButton;
