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
    </div>
  );
}