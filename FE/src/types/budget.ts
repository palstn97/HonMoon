// 기존 지출 데이터 타입
export interface ExpenseData {
  id: number
  category: string
  description: string
  amount: number
  date: string
  status: '완료' | '진행중' | '취소' | '예정'
  icon?: string
}

// 기존 지출 아이템 Props 타입
export interface ExpenseItemProps {
  expense: ExpenseData
  onClick?: (expense: ExpenseData) => void
}

// 기존 메인 컴포넌트 Props 타입
export interface RecentExpensesProps {
  expenses?: ExpenseData[]
  title?: string
  showAddButton?: boolean
  maxItems?: number
  onAddExpense?: () => void
  onExpenseClick?: (expense: ExpenseData) => void
  className?: string
}

// BudgetCategory 관련 타입 
export interface BudgetCategory {
  id: number // 기존 코드에서 number 타입 사용
  icon: string
  title: string // name 대신 title 사용
  used: number // spent 대신 used 사용
  total: number
  color: 'red' | 'yellow' | 'green' // 색상은 3가지로 제한
}

// 완료된 항목 타입 (BudgetSetting에서 사용)
export interface CompletedItems {
  completed: number
  total: number
}

// 모달에서 사용할 폼 데이터 타입
export interface BudgetCategoryFormData {
  title: string
  used: number
  total: number
  color: 'red' | 'yellow' | 'green'
}

//  BudgetCategoryItem 컴포넌트 Props 타입
export interface BudgetCategoryItemProps {
  icon: React.ReactNode
  title: string
  used: number
  total: number
  percentage: number
  color: 'red' | 'yellow' | 'green'
  onEdit: () => void
  onDelete: () => void
}

// Zustand Store 타입
export interface BudgetStore {
  // 상태
  categories: BudgetCategory[]
  loading: boolean
  
  // BudgetSetting에서 개별 수정할 수 있는 값들
  budgetSettings: {
    totalBudget: number      // 총 예산 (수동 설정 가능)
    marketAmount: number     // 사용 금액 (수동 설정 가능)  
    yearlyPurchase: number   // 남은 예산 (수동 설정 가능)
    completedItems: CompletedItems // 완료된 항목 (수동 설정)
  }
  
  // 계산된 값들 (카테고리 기반)
  calculatedTotalBudget: number    // 카테고리들의 총 예산 합계
  calculatedTotalUsed: number      // 카테고리들의 사용 금액 합계
  calculatedRemainingBudget: number // 계산된 남은 예산
  
  // 액션들
  setLoading: (loading: boolean) => void
  setCategories: (categories: BudgetCategory[]) => void
  
  // BudgetSetting 개별 값 수정
  updateBudgetSetting: (key: keyof BudgetStore['budgetSettings'], value: number | CompletedItems) => void
  
  // 카테고리 관련 액션들
  addCategory: (categoryData: BudgetCategoryFormData) => void
  updateCategory: (id: number, categoryData: BudgetCategoryFormData) => void
  deleteCategory: (id: number) => void
  fetchCategories: () => Promise<void>
}

// BudgetCategoryItem Props 타입
export interface BudgetCategoryItemProps {
  icon: string
  title: string
  used: number
  total: number
  percentage: number
  color: 'red' | 'yellow' | 'green'
  onEdit: () => void
  onDelete: () => void
}