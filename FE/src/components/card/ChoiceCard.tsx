import React from 'react';

type ChoiceOption = {
  icon: React.ReactNode;
  title: string;
  description: string;
  bgColor: string;
  hoverColor: string;
  iconBgColor: string;
  style?: React.CSSProperties;
  iconStyle?: React.CSSProperties;
  hoverStyle?: React.CSSProperties;
  onClick?: () => void;
};

type ChoiceCardProps = {
  title?: string;
  subtitle?: string;
  centerIcon?: React.ReactNode;
  centerIconStyle?: React.CSSProperties;
  options: ChoiceOption[];
};

const ChoiceCard = ({ title, subtitle, centerIcon, centerIconStyle, options }: ChoiceCardProps) => {
  return (
    <div className="w-full max-w-lg mx-auto">
      <div 
        className="bg-white shadow-lg p-4" 
        style={{ 
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          width: '840px'
        }}
      >
        {(title || subtitle || centerIcon) && (
          <div className="text-center mb-4">
            {centerIcon && (
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={centerIconStyle}
              >
                <div className="w-8 h-8">
                  {centerIcon}
                </div>
              </div>
            )}
            {title && (
              <h2 className="text-lg font-bold text-gray-900 mb-2">{title}</h2>
            )}
            {subtitle && (
              <p className="text-sm text-gray-600">{subtitle}</p>
            )}
          </div>
        )}
        
        <div className="flex justify-center" style={{ gap: '24px', marginTop: '40px', marginBottom: '32px' }}>
          {options.map((option, index) => (
            <div
              key={index}
              className="cursor-pointer transition-colors"
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '12px',
                width: '300px',
                ...option.style
              }}
              onMouseEnter={(e) => {
                if (option.hoverStyle) {
                  Object.assign(e.currentTarget.style, option.hoverStyle);
                }
              }}
              onMouseLeave={(e) => {
                if (option.style) {
                  Object.assign(e.currentTarget.style, option.style);
                }
              }}
              onClick={option.onClick}
            >
              <div className="flex flex-col items-center text-center" style={{ gap: '6px' }}>
                <div className="w-5 h-5">
                  {option.icon}
                </div>
                <h3 className="font-medium text-gray-900 text-xs">{option.title}</h3>
                <p className="text-xs text-gray-500">{option.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChoiceCard;