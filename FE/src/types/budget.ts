// 지출 데이터 타입
export interface ExpenseData {
  id: number
  category: string
  description: string
  amount: number
  date: string
  status: '완료' | '진행중' | '취소' | '예정'
  icon?: string
}

// 지출 아이템 Props 타입
export interface ExpenseItemProps {
  expense: ExpenseData
  onClick?: (expense: ExpenseData) => void
}

// 메인 컴포넌트 Props 타입
export interface RecentExpensesProps {
  expenses?: ExpenseData[]
  title?: string
  showAddButton?: boolean
  maxItems?: number
  onAddExpense?: () => void
  onExpenseClick?: (expense: ExpenseData) => void
  className?: string
}
