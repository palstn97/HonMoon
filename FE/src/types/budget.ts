// src/types/budget.ts

// ========== 백엔드 API 타입 정의 ==========

// 체크리스트 관련 타입
export type Importance = 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL';

export interface ChecklistResponseDto {
  id: number;
  categoryId: number;
  categoryName: string;
  isCompleted: boolean;
  importance: Importance;
}

export interface ChecklistRequestDto {
  categoryId: number;
  isCompleted: boolean;
  importance: Importance;
}

// 예산 관련 API 타입
export interface BudgetRequestDto {
  coupleId: number;
  checklistId: number;
  total: number;
  spentAmount: number;
}

export interface BudgetResponseDto {
  id: number;
  coupleId: number;
  checklistId: number;
  categoryName: string;
  total: number;
  spentAmount: number;
  remainingAmount: number;
  createdAt: string;
  updatedAt: string;
}

// 지출 내역 API 타입
export interface BudgetExpenseRequestDto {
  budgetId: number;
  expense: number;
  details: string;
  transactionUniqueNo?: number;
}

export interface BudgetExpenseResponseDto {
  id: number;
  budgetId: number;
  expense: number;
  details: string;
  transactionUniqueNo?: number;
  createdAt: string;
  updatedAt: string;
}

// ========== UI 컴포넌트 타입 정의 ==========

// BudgetSetting용 타입
export interface CompletedItems {
  completed: number;
  total: number;
}

export interface BudgetSettings {
  totalBudget: number;
  marketAmount: number;
  yearlyPurchase: number;
  completedItems: CompletedItems;
}

// BudgetCategory용 타입
export interface BudgetCategory {
  id: number;
  title: string;
  icon: string;
  used: number;
  total: number;
  color: 'red' | 'yellow' | 'green';
  percentage: number;
  checklistId: number;
  importance: Importance;
  isCompleted: boolean;
}

export interface BudgetCategoryFormData {
  title: string;
  used: number;
  total: number;
  color: 'red' | 'yellow' | 'green';
}

export interface BudgetCategoryItemProps {
  icon: string;
  title: string;
  used?: number;        // 선택적
  total?: number;       // 선택적
  percentage?: number;  // 선택적
  color: 'red' | 'yellow' | 'green';
  onEdit?: () => void;    // 선택적
  onDelete?: () => void;  // 선택적
  isEmpty?: boolean;      // 새로 추가
  onSetBudget?: () => void; // 새로 추가
}

// RecentExpenses용 타입
export interface ExpenseData {
  id: number;
  category: string;
  description: string;
  amount: number;
  date: string;
  status: '완료' | '진행중' | '취소' | '예정';
  icon?: string;
}

export interface ExpenseItemProps {
  expense: ExpenseData;
  onClick?: (expense: ExpenseData) => void;
}

export interface RecentExpensesProps {
  expenses?: ExpenseItem[];  // ExpenseData가 아닌 ExpenseItem
  title?: string;
  showAddButton?: boolean;
  maxItems?: number;
  onAddExpense?: () => void;
  onExpenseClick?: (expense: ExpenseItem) => void;  // ExpenseItem 타입으로 통일
  className?: string;
}

// TodoList용 타입
export interface TodoData {
  id: number;
  title: string;
  dueDate: string;
  status: '완료' | '진행중' | '예정' | '지연';
  isCompleted: boolean;
  category?: string;
  priority?: 'high' | 'medium' | 'low';
}

// ========== 통합/변환 타입 정의 ==========

// 체크리스트를 카테고리 옵션으로 변환하기 위한 타입
export interface CategoryOption {
  id: number;
  name: string;
  icon: string;
  importance: Importance;
  isCompleted: boolean;
}

// 예산 목록 아이템 (API 응답 + UI 요구사항 통합)
export interface BudgetListItem {
  id: number;
  checklistId: number;
  categoryName: string;
  icon: string;
  total: number;
  spentAmount: number;
  remainingAmount: number;
  percentage: number;
  importance: Importance;
  isCompleted: boolean;
  color: 'red' | 'yellow' | 'green';
}

// 지출 내역 (API 응답 + UI 요구사항 통합)
export interface ExpenseItem {
  id: number;
  budgetId: number;
  categoryName: string;
  amount: number;
  details: string;
  date: string;
  status: '완료' | '진행중' | '취소' | '예정';
  icon?: string;
  transactionUniqueNo?: number;
}

// 예산 통계 (BudgetSetting용)
export interface BudgetStats {
  totalBudget: number;
  totalSpent: number;
  totalRemaining: number;
  completedCategories: number;
  totalCategories: number;
  budgetUtilizationRate: number;
}

// 예산 개요 (전체 데이터)
export interface BudgetOverview {
  budgets: BudgetListItem[];
  checklists: ChecklistResponseDto[];
  stats: BudgetStats;
  expenses: ExpenseItem[];
}

// ========== 폼 데이터 타입 ==========

// 예산 생성 폼
export interface BudgetCreateFormData {
  checklistId: number;
  categoryName: string;
  total: number;
  importance: Importance;
}

// 지출 추가 폼
export interface ExpenseCreateFormData {
  budgetId: number;
  categoryName: string;
  amount: number;
  details: string;
  date?: string;
}

// ========== 유틸리티 타입 ==========

// API 응답 래퍼
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

// 에러 타입
export interface ApiError {
  message: string;
  status?: number;
  data?: any;
}

// 로딩 상태 타입
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// ========== 변환 함수 타입 ==========

// 체크리스트를 카테고리 옵션으로 변환
export type ChecklistToCategoryOption = (checklist: ChecklistResponseDto) => CategoryOption;

// API 응답을 UI 데이터로 변환
export type BudgetResponseToBudgetItem = (
  budgetResponse: any, 
  checklist: ChecklistResponseDto
) => BudgetListItem;

// 중요도에 따른 색상 매핑
export type ImportanceToColor = (importance: Importance) => 'red' | 'yellow' | 'green';

// 카테고리 아이콘 매핑
export type CategoryToIcon = (categoryName: string) => string;