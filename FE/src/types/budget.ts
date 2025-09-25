// types/budget.ts 
export interface ExpenseData {
  id: number
  category: string
  description: string
  amount: number
  date: string
  status: '완료' | '진행중' | '취소' | '예정'
  icon?: string
}

export interface ExpenseItemProps {
  expense: ExpenseData
  onClick?: (expense: ExpenseData) => void
}

export interface RecentExpensesProps {
  expenses?: ExpenseData[]
  title?: string
  showAddButton?: boolean
  maxItems?: number
  onAddExpense?: () => void
  onExpenseClick?: (expense: ExpenseData) => void
  className?: string
}

export interface CompletedItems {
  completed: number
  total: number
}

export interface BudgetCategoryFormData {
  title: string
  used: number
  total: number
  color: 'red' | 'yellow' | 'green'
}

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

// ========== API 연결을 위해 수정된 타입들 ==========

// BudgetCategory 타입 - API 필드 추가
export interface BudgetCategory {
  id: number
  checklistId: number
  categoryName: string
  icon: string
  title: string
  used: number
  total: number
  color: 'red' | 'yellow' | 'green'
  importance?: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'
  isCompleted?: boolean
}

// ========== API 응답 타입들 ==========

export interface ChecklistResponseDto {
  id: number
  categoryId: number
  categoryName: string
  isCompleted: boolean
  importance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'
}

// ========== Store 타입 ==========

export interface BudgetStore {
  // 기존 상태들
  categories: BudgetCategory[]
  loading: boolean
  error: string | null
  
  budgetSettings: {
    totalBudget: number
    marketAmount: number
    yearlyPurchase: number
    completedItems: CompletedItems
  }
  
  // 계산된 값들
  calculatedTotalBudget: number
  calculatedTotalUsed: number
  calculatedRemainingBudget: number
  
  // 기본 액션들
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setCategories: (categories: BudgetCategory[]) => void
  updateBudgetSetting: (key: keyof BudgetStore['budgetSettings'], value: number | CompletedItems) => void
  
  // 단순화된 액션들
  fetchCategories: () => Promise<void>
  addCategory: (categoryData: BudgetCategoryFormData) => void
  updateCategory: (id: number, categoryData: Partial<BudgetCategory>) => void
  deleteCategory: (id: number) => void
}

// ========== 데이터 변환 헬퍼 함수들 ==========

// 카테고리명에 따른 아이콘 매핑
const getIconForCategory = (categoryName: string): string => {
  const iconMap: { [key: string]: string } = {
    '스튜디오': '📸',
    '드레스': '👰',
    '메이크업': '💄',
    '신혼집': '🏠',
    '보증규모': '💰',
    '상견례': '🤝',
    '웨딩플래너': '📋',
    '웨딩밴드': '💍',
    '신혼여행': '✈️',
    '예복': '🤵',
    '본식 스냅': '📷',
    '스튜디오 촬영': '🎬',
    '혼주 한복': '👘',
    '혼주 메이크업': '💅',
    '청첩장': '💌',
    '식전영상': '🎥',
    '답례품': '🎁',
    '사례비': '💵'
  }
  return iconMap[categoryName] || '📝'
}

// importance에 따른 색상 매핑
const getColorFromImportance = (importance: string): 'red' | 'yellow' | 'green' => {
  switch (importance) {
    case 'REQUIRED': return 'red'
    case 'IMPORTANT': return 'yellow'
    case 'OPTIONAL': return 'green'
    default: return 'yellow'
  }
}

// API 데이터를 클라이언트 타입으로 변환
export const mapChecklistToBudgetCategory = (
  checklist: ChecklistResponseDto,
  budgetAmount: number = 0,
  usedAmount: number = 0
): BudgetCategory => {
  return {
    id: checklist.id,
    checklistId: checklist.id,
    categoryName: checklist.categoryName,
    icon: getIconForCategory(checklist.categoryName),
    title: checklist.categoryName,
    used: usedAmount,
    total: budgetAmount,
    color: getColorFromImportance(checklist.importance),
    importance: checklist.importance,
    isCompleted: checklist.isCompleted,
  }
}

// ========== 단순화된 API 서비스 클래스 ==========

class BudgetApiService {
  private baseUrl = '/api'
  private token: string | null = null

  constructor() {
    // 토큰 자동 설정
    const token = localStorage.getItem("accessToken") || 
                  localStorage.getItem("authToken") || 
                  localStorage.getItem("token")
    if (token) {
      this.token = token
    }
  }

  setToken(token: string) {
    this.token = token
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T | null> {
    const url = `${this.baseUrl}${endpoint}`
    const headers = {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...options?.headers,
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }

      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        console.warn('Non-JSON response received')
        return null
      }

      const data = await response.text()
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('API Request failed:', error)
      throw error
    }
  }

  // 체크리스트 조회 - Budget 카테고리로 사용
  async getChecklists(): Promise<ChecklistResponseDto[]> {
    const result = await this.request<ChecklistResponseDto[]>('/checklist')
    return result || []
  }
}

// 싱글톤 인스턴스
export const budgetApiService = new BudgetApiService()