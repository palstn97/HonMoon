import React from 'react';

type ChoiceOption = {
  icon: React.ReactNode;
  title: string;
  description?: string;

  /** 상태/동작 */
  selected?: boolean;
  onClick?: () => void;

  /** 클래스 기반 커스터마이즈 (Checklist가 이미 전달 중) */
  hoverClass?: string;      // 예: 'hover:bg-amber-50'
  iconBgClass?: string;     // 예: 'bg-gray-100'

  /** 인라인 스타일 기반 커스터마이즈 (둘 다 지원) */
  bgColor?: string;         // 예: 'white' | '#fff' ...
  hoverColor?: string;      // 예: '#fff7ed' ...
  iconBgColor?: string;     // 예: '#f3f4f6'
  style?: React.CSSProperties;
  hoverStyle?: React.CSSProperties;
};

type ChoiceCardProps = {
  title?: string;
  subtitle?: string;
  centerIcon?: React.ReactNode;

  /** 부모에서 사용하는 prop 이름을 그대로 지원 */
  maxWidthClass?: string;   // 예: 'max-w-[900px]'
  width?: string;           // 인라인 width도 허용

  options: ChoiceOption[];

  bottomButton?: {
    text: string;
    onClick: () => void;
    style?: React.CSSProperties;
    className?: string;
    disabled?: boolean;
  };
};

const ChoiceCard: React.FC<ChoiceCardProps> = ({
  title,
  subtitle,
  centerIcon,
  maxWidthClass,
  width,
  options,
  bottomButton,
}) => {
  return (
    <div className="w-full flex justify-center">
      <div
        className={`rounded-xl border border-gray-200 bg-white shadow-xl p-6 ${maxWidthClass || ''}`}
        style={{
          width: width || '840px',
        }}
      >
        {(title || subtitle || centerIcon) && (
          <div className="text-center mb-4">
            {centerIcon && (
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-gray-100">
                <div className="w-12 h-12">{centerIcon}</div>
              </div>
            )}
            {title && (
              <h2 className="text-lg font-bold text-gray-900 mb-2">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-sm text-gray-600">{subtitle}</p>
            )}
          </div>
        )}

        <div className="flex justify-center gap-6 mt-10 mb-8 flex-wrap">
          {options.map((option, idx) => {
            const baseStyle: React.CSSProperties = {
              background: option.bgColor ?? 'white',
              ...(option.style || {}),
            };

            const hoverStyle: React.CSSProperties = {
              background: option.hoverColor,
              ...(option.hoverStyle || {}),
            };

            return (
              <div
                key={idx}
                className={`
                  border border-gray-200 rounded-xl p-8 w-[300px] cursor-pointer
                  transition-all duration-200 hover:shadow-md
                  ${option.selected ? 'border-amber-500 shadow-amber-200 shadow-lg -translate-y-1' : ''}
                  ${option.hoverClass || ''}
                `}
                style={baseStyle}
                onMouseEnter={(e) => {
                  if (option.hoverClass || !option.hoverColor) return;
                  Object.assign(e.currentTarget.style, hoverStyle);
                }}
                onMouseLeave={(e) => {
                  if (option.hoverClass || !option.hoverColor) return;
                  Object.assign(e.currentTarget.style, baseStyle);
                }}
                onClick={option.onClick}
              >
                <div className="flex flex-col items-center text-center gap-1.5">
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center ${option.iconBgClass || 'bg-gray-100'}`}
                    style={{
                      background: option.iconBgClass ? undefined : (option.iconBgColor ?? undefined),
                    }}
                  >
                    <div className="w-8 h-8">{option.icon}</div>
                  </div>

                  <h3 className="font-medium text-gray-900 text-sm mt-2">
                    {option.title}
                  </h3>
                  {option.description && (
                    <p className="text-xs text-gray-500">
                      {option.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {bottomButton && (
          <div className="flex justify-center mt-9 mb-5">
            <button
              onClick={bottomButton.onClick}
              disabled={bottomButton.disabled}
              className={`rounded-lg px-6 py-3 text-sm font-medium transition ${bottomButton.className || ''}`}
              style={bottomButton.style}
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
