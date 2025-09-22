// components/card/ChoiceCard.tsx
import React from 'react';
import clsx from 'clsx';

export type ChoiceOption = {
  icon: React.ReactNode;
  title: string;
  description?: string;
  onClick?: () => void;

  /** Tailwind 기반 커스터마이징 */
  selected?: boolean;
  className?: string;
  hoverClass?: string;
  iconBgClass?: string;
};

export type ChoiceCardProps = {
  title?: string;
  subtitle?: string;
  centerIcon?: React.ReactNode;
  width?: string;
  options: ChoiceOption[];
  bottomButton?: {
    text: string;
    onClick: () => void;
    style?: React.CSSProperties;
  };
};

const ChoiceCard = ({ title, subtitle, centerIcon, width, options, bottomButton }: ChoiceCardProps) => {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <div 
        style={{ 
          backgroundColor: 'white',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          padding: '16px',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          width: width || '840px'
        }}
      >
        {(title || subtitle || centerIcon) && (
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            {centerIcon && (
              <div 
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px auto',
                  backgroundColor: '#f3f4f6'
                }}
              >
                <div style={{ width: '48px', height: '48px' }}>
                  {centerIcon}
                </div>
              </div>
            )}
            {title && (
              <h2 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: '8px',
                margin: '0 0 8px 0'
              }}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p style={{
                fontSize: '14px',
                color: '#4b5563',
                margin: '0'
              }}>
                {subtitle}
              </p>
            )}
          </div>
        )}
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '40px', marginBottom: '32px' }}>
          {options.map((option, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '30px',
                width: '300px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                ...option.style
              }}
              onMouseEnter={(e) => {
                if (option.hoverStyle) {
                  Object.assign(e.currentTarget.style, option.hoverStyle);
                }
              }}
              className={clsx(
                baseOptionItem,
                opt.selected ? selectedItem : unselectedItem,
                opt.className,
                opt.hoverClass && `hover:${opt.hoverClass}`
              )}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '6px' }}>
                <div style={{ width: '20px', height: '20px' }}>
                  {option.icon}
                </div>
                <h3 style={{
                  fontWeight: '500',
                  color: '#111827',
                  fontSize: '12px',
                  margin: '0'
                }}>
                  {option.title}
                </h3>
                <p style={{
                  fontSize: '12px',
                  color: '#6b7280',
                  margin: '0'
                }}>
                  {option.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {bottomButton && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '36px', marginBottom: '20px' }}>
            <button
              onClick={bottomButton.onClick}
              style={{
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s',
                ...bottomButton.style,
              }}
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