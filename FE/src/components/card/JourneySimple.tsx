// src/components/card/JourneySimple.tsx
export default function JourneySimple() {
  return (
    <div
      className="
        w-full max-w-[1142px] h-auto p-6 
        bg-yellow-100 rounded-xl 
        outline outline-1 outline-offset-[-1px] outline-yellow-300
        flex flex-col justify-start items-start
      "
    >
      {/* 헤더 */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
        <div className="flex flex-col">
          <h3 className="text-yellow-800 text-lg font-bold leading-7">
            웨딩 컨셉 & 예산 설정
          </h3>
          <p className="text-gray-600 text-sm leading-tight">
            웨딩 스타일 결정 및 전체 예산 계획
          </p>
        </div>

        <div className="px-3 py-1 bg-yellow-100 rounded-full flex items-center">
          <span className="text-yellow-800 text-xs font-medium leading-none">
            2024년 1월
          </span>
        </div>
      </div>

      {/* 체크리스트 아이템 */}
      <div className="pt-4 w-full">
        <ul
          className="
            flex flex-col sm:flex-row sm:flex-wrap 
            gap-x-6 gap-y-2 w-full
          "
        >
          {[
            "컨셉 결정 완료",
            "예산 배분 완료",
            "기본 계획 수립",
          ].map((label) => (
            <li
              key={label}
              className="flex items-center gap-2 w-full sm:w-1/2 lg:w-1/3"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-gray-600 text-sm">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
