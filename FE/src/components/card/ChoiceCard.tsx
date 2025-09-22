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
        className={[
          'rounded-xl border border-gray-200 bg-white shadow-xl p-4',
          maxWidthClass ?? '',
        ].join(' ')}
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
              <h2 className="text-[18px] font-bold text-gray-900 mb-2 m-0">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-[14px] text-gray-600 m-0">{subtitle}</p>
            )}
          </div>
        )}

        <div className="flex justify-center gap-6 mt-10 mb-8 flex-wrap">
          {options.map((option, idx) => {
            // 기본 스타일(인라인)
            const baseStyle: React.CSSProperties = {
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              padding: '30px',
              width: '300px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              background: option.bgColor ?? 'white',
              ...(option.style || {}),
            };

            // 선택 상태 강조(인라인)
            if (option.selected) {
              baseStyle.border = '1px solid #f59e0b'; // amber-500
              baseStyle.boxShadow = '0 6px 20px rgba(245, 158, 11, 0.25)';
              baseStyle.transform = 'translateY(-2px)';
            }

            // hover 스타일(인라인) 준비
            const hoverStyle: React.CSSProperties = {
              ...(option.hoverStyle || {}),
            };
            if (option.hoverColor) {
              hoverStyle.background = option.hoverColor;
            }

            return (
              <div
                key={idx}
                className={[
                  // 클래스 기반 hover가 오면 우선 적용
                  option.hoverClass ?? '',
                ].join(' ')}
                style={baseStyle}
                onMouseEnter={(e) => {
                  // 클래스 기반 hoverClass가 있는 경우, 인라인 hover 적용은 생략(충돌 방지)
                  if (option.hoverClass) return;
                  Object.assign(e.currentTarget.style, hoverStyle);
                }}
                onMouseLeave={(e) => {
                  if (option.hoverClass) return;
                  // 원래 스타일로 복귀
                  Object.assign(e.currentTarget.style, baseStyle);
                }}
                onClick={option.onClick}
              >
                <div className="flex flex-col items-center text-center gap-1.5">
                  <div
                    className={[
                      'w-20 h-20 rounded-full flex items-center justify-center',
                      option.iconBgClass ?? '',
                    ].join(' ')}
                    style={{
                      background: option.iconBgClass ? undefined : (option.iconBgColor ?? '#f3f4f6'),
                    }}
                  >
                    <div className="w-8 h-8">{option.icon}</div>
                  </div>

                  <h3 className="font-medium text-gray-900 text-[14px] m-0 mt-2">
                    {option.title}
                  </h3>
                  {option.description && (
                    <p className="text-[12px] text-gray-500 m-0">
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
              className="rounded-lg px-6 py-3 text-[14px] font-medium transition"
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
