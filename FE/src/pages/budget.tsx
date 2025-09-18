// src/pages/budget.tsx
import JourneySimple from "../components/card/JourneySimple";
import JourneyDetail from "../components/card/JourneyDetail";  
import StoresLists from "../components/selection/StoresLists";
import ContentsCards from "../components/card/ContentsCards";

export default function Budget() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">예산관리 페이지</h1>
      <p className="mt-2 text-gray-600">
        여기가 /budget 으로 접속했을 때 보이는 예산관리 페이지입니다.
        현재는 컴포넌트 확인용으로 사용중입니다.
      </p>

      <div className="mt-6 space-y-4">  {/* ✅ 컴포넌트들 간격 조정 */}
        <JourneySimple
          title="웨딩 컨셉 & 예산 설정"
          subtitle="웨딩 스타일 결정 및 전체 예산 계획"
          badge="2024년 1월"
          items={[
            { label: "컨셉 결정 완료", completed: true },
            { label: "예산 배분 완료", completed: true },
            { label: "기본 계획 수립", completed: false }
          ]}
          theme="yellow"
        />
        
        <JourneyDetail title="테스트 제목" progress={56} />  
        <StoresLists></StoresLists>
        <ContentsCards></ContentsCards>
      </div>
    </div>
  );
}