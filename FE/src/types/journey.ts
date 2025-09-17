export type JourneyItem = { label: string; done: boolean };

export interface JourneySnapshot {
  title: string;         // "웨딩 여정"
  subtitle?: string;     // "단계별 가이드"
  badge?: string;        // "진행중"
  items: JourneyItem[];  // 홈에 뿌릴 요약 항목
}