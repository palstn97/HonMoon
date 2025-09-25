// // types/budget.ts 
// export interface ExpenseData {
//   id: number
//   category: string
//   description: string
//   amount: number
//   date: string
//   status: '완료' | '진행중' | '취소' | '예정'
//   icon?: string
// }

// export interface ExpenseItemProps {
//   expense: ExpenseData
//   onClick?: (expense: ExpenseData) => void
// }

// export interface RecentExpensesProps {
//   expenses?: ExpenseData[]
//   title?: string
//   showAddButton?: boolean
//   maxItems?: number
//   onAddExpense?: () => void
//   onExpenseClick?: (expense: ExpenseData) => void
//   className?: string
// }

// export interface CompletedItems {
//   completed: number
//   total: number
// }

// export interface BudgetCategoryFormData {
//   title: string
//   used: number
//   total: number
//   color: 'red' | 'yellow' | 'green'
// }

// export interface BudgetCategoryItemProps {
//   icon: React.ReactNode
//   title: string
//   used: number
//   total: number
//   percentage: number
//   color: 'red' | 'yellow' | 'green'
//   onEdit: () => void
//   onDelete: () => void
// }

// // ========== API 연결을 위해 수정된 타입들 ==========

// // BudgetCategory 타입 - API 필드 추가
// export interface BudgetCategory {
//   id: number
//   checklistId: number  // API 연결을 위해 추가
//   categoryName: string // API 응답의 categoryName과 매핑
//   icon: string
//   title: string
//   used: number
//   total: number
//   color: 'red' | 'yellow' | 'green'
//   importance?: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL' // API 필드 추가
//   isCompleted?: boolean // API 필드 추가
// }

// // ========== API 응답 타입들 (새로 추가) ==========

// export interface ChecklistResponseDto {
//   id: number
//   categoryId: number
//   categoryName: string
//   isCompleted: boolean
//   importance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'
// }

// export interface BudgetRequestDto {
//   id?: number
//   coupleId?: number
//   checklistId: number
//   total: number
//   spentAmount: number
// }

// export interface BudgetExpenseRequestDto {
//   id?: number
//   budgetId: number
//   expense: number
//   details: string
//   transactionUniqueNo?: number
// }

// // ========== Store 타입 - API 연결 기능 추가 ==========

// export interface BudgetStore {
//   // 기존 상태들
//   categories: BudgetCategory[]
//   loading: boolean
//   error: string | null // 에러 상태 추가
  
//   budgetSettings: {
//     totalBudget: number
//     marketAmount: number
//     yearlyPurchase: number
//     completedItems: CompletedItems
//   }
  
//   // 계산된 값들
//   calculatedTotalBudget: number
//   calculatedTotalUsed: number
//   calculatedRemainingBudget: number
  
//   // 기존 액션들
//   setLoading: (loading: boolean) => void
//   setError: (error: string | null) => void // 에러 액션 추가
//   setCategories: (categories: BudgetCategory[]) => void
//   updateBudgetSetting: (key: keyof BudgetStore['budgetSettings'], value: number | CompletedItems) => void
  
//   // API 연결 액션들 (기존 액션들을 API 버전으로 변경)
//   fetchCategories: () => Promise<void>
//   addCategory: (categoryData: {
//     categoryId: number
//     importance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'
//     totalBudget: number
//   }) => Promise<void>
//   updateCategory: (id: number, categoryData: Partial<BudgetCategory>) => Promise<void>
//   deleteCategory: (id: number) => Promise<void>
  
//   // 지출 관련 액션들 (새로 추가)
//   addExpense: (checklistId: number, expenseData: {
//     amount: number
//     details: string
//   }) => Promise<void>
//   updateExpense: (expenseId: number, expenseData: {
//     amount: number
//     details: string
//   }) => Promise<void>
//   deleteExpense: (expenseId: number) => Promise<void>
// }

// // ========== 데이터 변환 헬퍼 함수들 (새로 추가) ==========

// // API 데이터를 클라이언트 타입으로 변환
// export const mapApiToBudgetCategory = (
//   checklist: ChecklistResponseDto,
//   budgetData?: any
// ): BudgetCategory => {
//   // importance에 따른 색상 매핑
//   const getColorFromImportance = (importance: string): 'red' | 'yellow' | 'green' => {
//     switch (importance) {
//       case 'REQUIRED': return 'red'
//       case 'IMPORTANT': return 'yellow'
//       case 'OPTIONAL': return 'green'
//       default: return 'yellow'
//     }
//   }

//   // 카테고리별 기본 아이콘
//   const getIconForCategory = (categoryId: number): string => {
//     const iconMap: { [key: number]: string } = {
//       1: '💒', // 웨딩홀
//       2: '📸', // 스튜디오
//       3: '👰', // 드레스
//       4: '💄', // 메이크업
//     }
//     return iconMap[categoryId] || '📝'
//   }

//   return {
//     id: checklist.id,
//     checklistId: checklist.id,
//     categoryName: checklist.categoryName,
//     icon: getIconForCategory(checklist.categoryId),
//     title: checklist.categoryName,
//     used: budgetData?.spentAmount || 0,
//     total: budgetData?.total || 0,
//     color: getColorFromImportance(checklist.importance),
//     importance: checklist.importance,
//     isCompleted: checklist.isCompleted,
//   }
// }

// // ========== API 서비스 클래스 (새로 추가) ==========

// class BudgetApiService {
//   private baseUrl = 'http://j13a606.p.ssafy.io:3000/api'
//   private token: string | null = null

//   setToken(token: string) {
//     this.token = token
//   }

//   private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
//     const url = `${this.baseUrl}${endpoint}`
//     const headers = {
//       'Content-Type': 'application/json',
//       ...(this.token && { Authorization: `Bearer ${this.token}` }),
//       ...options?.headers,
//     }

//     const response = await fetch(url, {
//       ...options,
//       headers,
//     })

//     if (!response.ok) {
//       throw new Error(`API Error: ${response.status} ${response.statusText}`)
//     }

//     const data = await response.text()
//     return data ? JSON.parse(data) : null
//   }

//   // 체크리스트 조회
//   async getChecklists(): Promise<ChecklistResponseDto[]> {
//     return this.request<ChecklistResponseDto[]>('/checklist')
//   }

//   // 예산 조회
//   async getBudget(checklistId: number): Promise<any> {
//     return this.request<any>('/budget/one', {
//       method: 'GET',
//       body: JSON.stringify({ checklistId }),
//     })
//   }

//   // 예산 생성
//   async createBudget(data: BudgetRequestDto): Promise<string> {
//     return this.request<string>('/budget/one', {
//       method: 'POST',
//       body: JSON.stringify(data),
//     })
//   }

//   // 예산 수정
//   async updateBudget(data: BudgetRequestDto): Promise<string> {
//     return this.request<string>('/budget/one', {
//       method: 'PATCH',
//       body: JSON.stringify(data),
//     })
//   }

//   // 예산 삭제
//   async deleteBudget(checklistId: number): Promise<string> {
//     return this.request<string>('/budget/one', {
//       method: 'DELETE',
//       body: JSON.stringify({ checklistId }),
//     })
//   }

//   // 체크리스트 생성
//   async createChecklist(data: {
//     categoryId: number
//     isCompleted?: boolean
//     importance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'
//   }): Promise<ChecklistResponseDto> {
//     return this.request<ChecklistResponseDto>('/checklist', {
//       method: 'POST',
//       body: JSON.stringify(data),
//     })
//   }

//   // 체크리스트 수정
//   async updateChecklist(id: number, data: {
//     categoryId?: number
//     isCompleted?: boolean
//     importance?: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'
//   }): Promise<ChecklistResponseDto> {
//     return this.request<ChecklistResponseDto>(`/checklist/${id}`, {
//       method: 'PUT',
//       body: JSON.stringify(data),
//     })
//   }

//   // 체크리스트 삭제
//   async deleteChecklist(id: number): Promise<string> {
//     return this.request<string>(`/checklist/${id}`, {
//       method: 'DELETE',
//     })
//   }

//   // 지출 내역 등록
//   async createExpense(data: BudgetExpenseRequestDto): Promise<string> {
//     return this.request<string>('/budget/expense', {
//       method: 'POST',
//       body: JSON.stringify(data),
//     })
//   }

//   // 지출 내역 수정
//   async updateExpense(data: BudgetExpenseRequestDto): Promise<string> {
//     return this.request<string>('/budget/expense', {
//       method: 'PATCH',
//       body: JSON.stringify(data),
//     })
//   }

//   // 지출 내역 삭제
//   async deleteExpense(data: BudgetExpenseRequestDto): Promise<string> {
//     return this.request<string>('/budget/expense/one', {
//       method: 'DELETE',
//       body: JSON.stringify(data),
//     })
//   }
// }

// // 싱글톤 인스턴스
// export const budgetApiService = new BudgetApiService()