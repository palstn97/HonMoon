// src/types/budget.ts
export type BudgetCategoryKey =
  | 'hall' | 'dress' | 'photo' | 'flowers' | 'makeup' | 'honeymoon' | 'other';

export interface BudgetCategory {
  id: string;
  key: BudgetCategoryKey;        // 식별용 enum
  title: string;                 // 화면용 표시명
  budget: number;                // 카테고리 예산
  used: number;                  // 지출 합계(서버 집계 or 프론트 계산)
}

export interface BudgetOverview {
  totalBudget: number;           // 전체 예산
  totalUsed: number;             // 전체 사용액
}

export interface BudgetSnapshot {
  overview: BudgetOverview;
  categories: BudgetCategory[];
  updatedAt: string;
}
