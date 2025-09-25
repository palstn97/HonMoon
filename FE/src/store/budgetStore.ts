// import { create } from 'zustand'
// import { devtools, persist } from 'zustand/middleware'
// import type { BudgetStore, BudgetCategory, BudgetCategoryFormData, CompletedItems } from '../types/budget'
// import { budgetApiService, mapApiToBudgetCategory } from '../types/budget'

// // 백업용 더미 데이터 (API 실패 시 사용)
// const fallbackCategories: BudgetCategory[] = [
//   {
//     id: 1,
//     checklistId: 1,
//     categoryName: '드레스/정장',
//     icon: '👗',
//     title: '드레스/정장',
//     used: 800000,
//     total: 3000000,
//     color: 'red'
//   },
//   {
//     id: 2,
//     checklistId: 2,
//     categoryName: '사진/영상',
//     icon: '📸',
//     title: '사진/영상',
//     used: 1800000,
//     total: 2500000,
//     color: 'yellow'
//   },
//   {
//     id: 3,
//     checklistId: 3,
//     categoryName: '메이크업',
//     icon: '💄',
//     title: '메이크업',
//     used: 900000,
//     total: 1500000,
//     color: 'yellow'
//   },
//   {
//     id: 4,
//     checklistId: 4,
//     categoryName: '기타',
//     icon: '🎁',
//     title: '기타',
//     used: 1200000,
//     total: 3000000,
//     color: 'green'
//   }
// ]

// export const useBudgetStore = create<BudgetStore>()(
//   devtools(
//     persist(
//       (set, get) => ({
//         // 초기 상태
//         categories: [],
//         loading: true,
//         error: null, // 에러 상태 추가

//         // BudgetSetting에서 개별 관리하는 값들
//         budgetSettings: {
//           totalBudget: 0,
//           marketAmount: 0,
//           yearlyPurchase: 0,
//           completedItems: { completed: 0, total: 0 }
//         },

//         // 카테고리 기반 계산된 값들 (실시간 계산)
//         get calculatedTotalBudget() {
//           return get().categories.reduce((sum, category) => sum + category.total, 0)
//         },

//         get calculatedTotalUsed() {
//           return get().categories.reduce((sum, category) => sum + category.used, 0)
//         },

//         get calculatedRemainingBudget() {
//           return get().calculatedTotalBudget - get().calculatedTotalUsed
//         },

//         // 기본 액션들
//         setLoading: (loading: boolean) => set({ loading }, false, 'setLoading'),

//         setError: (error: string | null) => set({ error }, false, 'setError'),

//         setCategories: (categories: BudgetCategory[]) => set({ categories }, false, 'setCategories'),

//         // BudgetSetting 개별 값 수정
//         updateBudgetSetting: (key, value) => set((state) => ({
//           budgetSettings: {
//             ...state.budgetSettings,
//             [key]: value
//           }
//         }), false, 'updateBudgetSetting'),

//         // API로 카테고리 데이터 로드
//         fetchCategories: async () => {
//           set({ loading: true, error: null }, false, 'fetchCategories/start')
          
//           try {
//             // 1. 체크리스트 목록 조회
//             const checklists = await budgetApiService.getChecklists()
            
//             // 2. 각 체크리스트의 예산 정보 조회
//             const budgetPromises = checklists.map(async (checklist) => {
//               try {
//                 const budgetData = await budgetApiService.getBudget(checklist.id)
//                 return mapApiToBudgetCategory(checklist, budgetData)
//               } catch (error) {
//                 // 예산 데이터가 없는 경우 기본값으로 처리
//                 console.warn(`Budget data not found for checklist ${checklist.id}:`, error)
//                 return mapApiToBudgetCategory(checklist)
//               }
//             })
            
//             const categories = await Promise.all(budgetPromises)
            
//             set({ 
//               categories, 
//               loading: false,
//               error: null
//             }, false, 'fetchCategories/success')
            
//             // 카테고리 로드 후 BudgetSetting 값들을 계산된 값으로 자동 업데이트
//             const calculatedTotalBudget = categories.reduce((sum, cat) => sum + cat.total, 0)
//             const calculatedTotalUsed = categories.reduce((sum, cat) => sum + cat.used, 0)
            
//             set((state) => ({
//               budgetSettings: {
//                 ...state.budgetSettings,
//                 totalBudget: calculatedTotalBudget,
//                 marketAmount: calculatedTotalUsed,
//                 yearlyPurchase: calculatedTotalBudget - calculatedTotalUsed,
//                 completedItems: {
//                   completed: categories.filter(cat => cat.isCompleted).length,
//                   total: categories.length
//                 }
//               }
//             }), false, 'updateBudgetSettings/calculated')
            
//           } catch (error) {
//             console.error('API 호출 실패, 백업 데이터 사용:', error)
            
//             // API 실패 시 백업 데이터 사용
//             set({ 
//               categories: fallbackCategories, 
//               loading: false,
//               error: error instanceof Error ? error.message : 'Failed to fetch categories'
//             }, false, 'fetchCategories/fallback')
            
//             // 백업 데이터로 BudgetSetting 업데이트
//             const calculatedTotalBudget = fallbackCategories.reduce((sum, cat) => sum + cat.total, 0)
//             const calculatedTotalUsed = fallbackCategories.reduce((sum, cat) => sum + cat.used, 0)
            
//             set((state) => ({
//               budgetSettings: {
//                 ...state.budgetSettings,
//                 totalBudget: calculatedTotalBudget,
//                 marketAmount: calculatedTotalUsed,
//                 yearlyPurchase: calculatedTotalBudget - calculatedTotalUsed
//               }
//             }), false, 'updateBudgetSettings/fallback')
//           }
//         },

//         // 카테고리 추가 (API 연결)
//         addCategory: async (categoryData: {
//           categoryId: number
//           importance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'
//           totalBudget: number
//         }) => {
//           set({ loading: true, error: null }, false, 'addCategory/start')
          
//           try {
//             // 1. 체크리스트 생성
//             const checklist = await budgetApiService.createChecklist({
//               categoryId: categoryData.categoryId,
//               importance: categoryData.importance,
//               isCompleted: false,
//             })
            
//             // 2. 예산 생성
//             await budgetApiService.createBudget({
//               checklistId: checklist.id,
//               total: categoryData.totalBudget,
//               spentAmount: 0,
//             })
            
//             // 3. 전체 데이터 새로고침
//             await get().fetchCategories()
            
//           } catch (error) {
//             console.error('카테고리 추가 실패:', error)
//             set({ 
//               error: error instanceof Error ? error.message : 'Failed to add category',
//               loading: false
//             }, false, 'addCategory/error')
//           }
//         },

//         // 카테고리 수정 (API 연결)
//         updateCategory: async (id: number, categoryData: Partial<BudgetCategory>) => {
//           set({ loading: true, error: null }, false, 'updateCategory/start')
          
//           try {
//             // 1. 체크리스트 정보 수정
//             if (categoryData.importance !== undefined || categoryData.isCompleted !== undefined) {
//               await budgetApiService.updateChecklist(id, {
//                 importance: categoryData.importance,
//                 isCompleted: categoryData.isCompleted,
//               })
//             }
            
//             // 2. 예산 정보 수정
//             if (categoryData.total !== undefined || categoryData.used !== undefined) {
//               await budgetApiService.updateBudget({
//                 checklistId: id,
//                 total: categoryData.total || 0,
//                 spentAmount: categoryData.used || 0,
//               })
//             }
            
//             // 3. 전체 데이터 새로고침
//             await get().fetchCategories()
            
//           } catch (error) {
//             console.error('카테고리 수정 실패:', error)
//             set({ 
//               error: error instanceof Error ? error.message : 'Failed to update category',
//               loading: false
//             }, false, 'updateCategory/error')
//           }
//         },

//         // 카테고리 삭제 (API 연결)
//         deleteCategory: async (id: number) => {
//           set({ loading: true, error: null }, false, 'deleteCategory/start')
          
//           try {
//             // 1. 예산 삭제
//             await budgetApiService.deleteBudget(id)
            
//             // 2. 체크리스트 삭제
//             await budgetApiService.deleteChecklist(id)
            
//             // 3. 전체 데이터 새로고침
//             await get().fetchCategories()
            
//           } catch (error) {
//             console.error('카테고리 삭제 실패:', error)
//             set({ 
//               error: error instanceof Error ? error.message : 'Failed to delete category',
//               loading: false
//             }, false, 'deleteCategory/error')
//           }
//         },

//         // 지출 추가 (새로 추가)
//         addExpense: async (checklistId: number, expenseData: {
//           amount: number
//           details: string
//         }) => {
//           set({ loading: true, error: null }, false, 'addExpense/start')
          
//           try {
//             const category = get().categories.find(cat => cat.checklistId === checklistId)
//             if (!category) {
//               throw new Error('Category not found')
//             }
            
//             // 현재 사용 금액에 새 지출 추가
//             const newUsedAmount = category.used + expenseData.amount
            
//             await budgetApiService.updateBudget({
//               checklistId: checklistId,
//               total: category.total,
//               spentAmount: newUsedAmount,
//             })
            
//             // 전체 데이터 새로고침
//             await get().fetchCategories()
            
//           } catch (error) {
//             console.error('지출 추가 실패:', error)
//             set({ 
//               error: error instanceof Error ? error.message : 'Failed to add expense',
//               loading: false
//             }, false, 'addExpense/error')
//           }
//         },

//         // 지출 수정 (새로 추가)
//         updateExpense: async (expenseId: number, expenseData: {
//           amount: number
//           details: string
//         }) => {
//           set({ loading: true, error: null }, false, 'updateExpense/start')
          
//           try {
//             // 실제로는 별도의 지출 관리 API가 필요할 수 있음
//             // 현재는 예산의 spentAmount만 수정
//             console.warn('updateExpense: 실제 구현 필요')
            
//             // 전체 데이터 새로고침
//             await get().fetchCategories()
            
//           } catch (error) {
//             console.error('지출 수정 실패:', error)
//             set({ 
//               error: error instanceof Error ? error.message : 'Failed to update expense',
//               loading: false
//             }, false, 'updateExpense/error')
//           }
//         },

//         // 지출 삭제 (새로 추가)
//         deleteExpense: async (expenseId: number) => {
//           set({ loading: true, error: null }, false, 'deleteExpense/start')
          
//           try {
//             // 실제로는 별도의 지출 관리 API가 필요할 수 있음
//             console.warn('deleteExpense: 실제 구현 필요')
            
//             // 전체 데이터 새로고침
//             await get().fetchCategories()
            
//           } catch (error) {
//             console.error('지출 삭제 실패:', error)
//             set({ 
//               error: error instanceof Error ? error.message : 'Failed to delete expense',
//               loading: false
//             }, false, 'deleteExpense/error')
//           }
//         },

//       }),
//       {
//         name: 'budget-storage',
//         // loading과 error는 저장하지 않음
//         partialize: (state) => ({
//           categories: state.categories,
//           budgetSettings: state.budgetSettings,
//         }),
//       }
//     ),
//     {
//       name: 'budget-store',
//     }
//   )
// )

// // 기존 selector들 + 에러 selector 추가
// export const selectCategories = (state: BudgetStore) => state.categories
// export const selectLoading = (state: BudgetStore) => state.loading
// export const selectError = (state: BudgetStore) => state.error
// export const selectBudgetSettings = (state: BudgetStore) => state.budgetSettings
// export const selectCalculatedTotalBudget = (state: BudgetStore) => state.calculatedTotalBudget
// export const selectCalculatedTotalUsed = (state: BudgetStore) => state.calculatedTotalUsed
// export const selectCalculatedRemainingBudget = (state: BudgetStore) => state.calculatedRemainingBudget