const CheckHeader = () => {
  const primary500 = "var(--color-primary-500, #0b64f4)";
  const primary50 = "var(--color-primary-50, #ecf1f9)";
  const text800 = "var(--color-text, var(--color-neutral-800))";
  const textSecondary = "var(--color-text-secondary, var(--color-neutral-600))";
  const neutralLight = "var(--color-neutral-300, #b4b3b1)";
  const neutralMuted = "var(--color-neutral-400, #9b9997)";

  return (
    <div 
      className="min-h-screen flex flex-col justify-center items-center text-center px-8"
      style={{
        background: `linear-gradient(180deg, ${primary50} 0%, rgba(255, 255, 255, 0.8) 40%, rgba(255, 255, 255, 1) 100%)`,
      }}
    >
      <div className="max-w-4xl w-full">

        <h1 
          className="font-bold mb-8"
          style={{
            color: text800,
            fontSize: "48px",
            lineHeight: "1.1",
            fontWeight: "700",
            marginBottom: "60px",
          }}
        >
          결혼 준비,{" "}
          <span style={{ color: primary500 }}>
            어떤 것이 필요하신가요?
          </span>
        </h1>
        
        {/* 서브 텍스트 */}
        <p 
          className="mb-20"
          style={{
            color: textSecondary,
            fontSize: "18px",
            lineHeight: "1.6",
            fontWeight: "400",
            marginBottom: "80px",
          }}
        >
          필요한 항목을 선택하시면 맞춤 예식 계획을 제공해드려요
        </p>
        
        {/* 스텝 인디케이터 */}
        <div className="flex items-center justify-center gap-12">
          {/* 스텝 1 - 활성화 */}
          <div className="flex items-center gap-4">
            <div
              className="rounded-full flex items-center justify-center font-semibold border-2"
              style={{
                width: "30px",
                height: "30px",
                backgroundColor: "white",
                borderColor: neutralLight,
                color: neutralMuted,
                fontSize: "16px",
              }}
            >
              1
            </div>
            <span
              className="font-medium"
              style={{
                color: neutralMuted,
                fontSize: "16px",
                marginLeft: "10px",
                marginRight: "10px",
              }}
            >
              테마 선택
            </span>
          </div>
          
          {/* 연결선 */}
          <div 
            style={{
              width: "60px",
              height: "2px",
              backgroundColor: neutralLight,
            }}
          />
          
          {/* 스텝 2 - 비활성화 */}
          <div className="flex items-center gap-4">
            <div
              className="rounded-full flex items-center justify-center font-semibold border-2"
              style={{
                width: "30px",
                height: "30px",
                backgroundColor: "white",
                borderColor: neutralLight,
                color: neutralMuted,
                fontSize: "16px",
                marginLeft: "10px",
              }}
            >
              2
            </div>
            <span
              className="font-medium"
              style={{
                color: neutralMuted,
                fontSize: "16px",
                marginLeft: "10px"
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