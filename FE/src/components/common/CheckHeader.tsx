interface CheckHeaderProps {
  currentStep?: number;
  title?: string;
  subtitle?: string;
}

const CheckHeader = ({
  currentStep = 0,
  title = "결혼 준비, 어떤 것이 필요하신가요?",
  subtitle = "원하는 웨딩홀 스타일과 분위기를 선택해 주세요."
}: CheckHeaderProps) => {
  const primary500 = 'var(--color-primary-500, #DAA520)';
  const text800 = 'var(--color-text, var(--color-neutral-800, #2D2D2D))';
  const textSecondary = 'var(--color-text-secondary, var(--color-neutral-600, #666666))';
  const neutralLight = 'var(--color-neutral-300, rgba(218, 165, 32, 0.3))';
  const neutralMuted = 'var(--color-neutral-400, rgba(139, 69, 19, 0.6))';

  return (
    <div
      className="relative z-10 flex flex-col justify-center items-center text-center px-8"
      style={{
        background: 'transparent',
        paddingTop: '8rem',
        paddingBottom: '4rem',
      }}
    >
      <div className="max-w-4xl w-full">
        <h1
          className="font-bold mb-8"
          style={{
            color: text800,
            fontSize: '48px',
            lineHeight: '1.1',
            fontWeight: '300',
            marginBottom: '60px',
            fontFamily: 'Georgia, serif',
            textShadow: '0 2px 4px rgba(139, 69, 19, 0.1)',
            letterSpacing: '1px',
          }}
        >
          {title.includes('어떤 것이') ? (
            <>
              결혼 준비,{' '}
              <span style={{ color: primary500 }}>어떤 것이 필요하신가요?</span>
            </>
          ) : (
            title
          )}
        </h1>

        {/* 서브 텍스트 */}
        <p
          className="mb-20"
          style={{
            color: textSecondary,
            fontSize: '18px',
            lineHeight: '1.6',
            fontWeight: '400',
            marginBottom: '80px',
            fontFamily: 'Georgia, serif',
          }}
        >
          {subtitle}
        </p>

        {/* 스텝 인디케이터 */}
        <div className="flex items-center justify-center gap-12">
          {/* 스텝 1 */}
          <div className="flex items-center gap-4">
            <div
              className="rounded-full flex items-center justify-center font-semibold border-2"
              style={{
                width: '30px',
                height: '30px',
                backgroundColor: currentStep >= 0 ? primary500 : 'white',
                borderColor: currentStep >= 0 ? primary500 : neutralLight,
                color: currentStep >= 0 ? 'white' : neutralMuted,
                fontSize: '16px',
                transition: 'all 0.3s ease',
              }}
            >
              1
            </div>
            <span
              className="font-medium"
              style={{
                color: currentStep >= 0 ? primary500 : neutralMuted,
                fontSize: '16px',
                marginLeft: '10px',
                marginRight: '10px',
                fontFamily: 'Georgia, serif',
                transition: 'color 0.3s ease',
              }}
            >
              테마 선택
            </span>
          </div>

          {/* 연결선 */}
          <div
            style={{
              width: '60px',
              height: '2px',
              backgroundColor: currentStep >= 1 ? primary500 : neutralLight,
              transition: 'background-color 0.3s ease',
            }}
          />

          {/* 스텝 2 */}
          <div className="flex items-center gap-4">
            <div
              className="rounded-full flex items-center justify-center font-semibold border-2"
              style={{
                width: '30px',
                height: '30px',
                backgroundColor: currentStep >= 1 ? primary500 : 'white',
                borderColor: currentStep >= 1 ? primary500 : neutralLight,
                color: currentStep >= 1 ? 'white' : neutralMuted,
                fontSize: '16px',
                marginLeft: '10px',
                transition: 'all 0.3s ease',
              }}
            >
              2
            </div>
            <span
              className="font-medium"
              style={{
                color: currentStep >= 1 ? primary500 : neutralMuted,
                fontSize: '16px',
                marginLeft: '10px',
                fontFamily: 'Georgia, serif',
                transition: 'color 0.3s ease',
              }}
            >
              카테고리 선택
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckHeader;
