import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { BudgetStore, BudgetCategory, BudgetCategoryFormData, CompletedItems } from '../../types/budget'

// 초기 더미 데이터 (기존 BudgetCategory.tsx와 동일)
const initialCategories: BudgetCategory[] = [
  {
    id: 1,
    icon: '👗',
    title: '드레스/정장',
    used: 800000,
    total: 3000000,
    color: 'red'
  },
  {
    id: 2,
    icon: '📸',
    title: '사진/영상',
    used: 1800000,
    total: 2500000,
    color: 'yellow'
  },
  {
    id: 3,
    icon: '💄',
    title: '메이크업',
    used: 900000,
    total: 1500000,
    color: 'yellow'
  },
  {
    id: 4,
    icon: '🎁',
    title: '기타',
    used: 1200000,
    total: 3000000,
    color: 'green'
  }
]

export const useBudgetStore = create<BudgetStore>()(
  devtools(
    persist(
      (set, get) => ({
        // 초기 상태
        categories: [],
        loading: true,

        // BudgetSetting에서 개별 관리하는 값들 (기존 BudgetSetting.tsx 초기값 반영)
        budgetSettings: {
          totalBudget: 0,
          marketAmount: 0,
          yearlyPurchase: 0,
          completedItems: { completed: 0, total: 0 }
        },

        // 카테고리 기반 계산된 값들 (실시간 계산)
        get calculatedTotalBudget() {
          return get().categories.reduce((sum, category) => sum + category.total, 0)
        },

        get calculatedTotalUsed() {
          return get().categories.reduce((sum, category) => sum + category.used, 0)
        },

        get calculatedRemainingBudget() {
          return get().calculatedTotalBudget - get().calculatedTotalUsed
        },

        // 기본 액션들
        setLoading: (loading: boolean) => set({ loading }, false, 'setLoading'),

        setCategories: (categories: BudgetCategory[]) => set({ categories }, false, 'setCategories'),

        // BudgetSetting 개별 값 수정
        updateBudgetSetting: (key, value) => set((state) => ({
          budgetSettings: {
            ...state.budgetSettings,
            [key]: value
          }
        }), false, 'updateBudgetSetting'),

        // 초기 데이터 로드 (기존 BudgetCategory.tsx의 fetchCategories 로직과 동일)
        fetchCategories: async () => {
          set({ loading: true }, false, 'fetchCategories/start')
          
          try {
            // TODO: 실제 API 엔드포인트로 교체
            // const response = await fetch('/api/budget-categories');
            // const data = await response.json();
            // setCategories(data);
            
            // 임시 데이터 (API 연결 전까지) - 기존 코드와 동일한 로직
            await new Promise(resolve => setTimeout(resolve, 500)) // 로딩 시뮬레이션
            
            set({ 
              categories: initialCategories, 
              loading: false 
            }, false, 'fetchCategories/success')
            
            // 카테고리 로드 후 BudgetSetting 값들을 계산된 값으로 자동 업데이트
            const calculatedTotalBudget = initialCategories.reduce((sum, cat) => sum + cat.total, 0)
            const calculatedTotalUsed = initialCategories.reduce((sum, cat) => sum + cat.used, 0)
            
            set((state) => ({
              budgetSettings: {
                ...state.budgetSettings,
                totalBudget: calculatedTotalBudget,
                marketAmount: calculatedTotalUsed,
                yearlyPurchase: calculatedTotalBudget - calculatedTotalUsed
              }
            }), false, 'updateBudgetSettings/calculated')
            
          } catch (error) {
            console.error('카테고리 데이터 로드 실패:', error)
            set({ 
              categories: [], 
              loading: false 
            }, false, 'fetchCategories/error')
          }
        },

        // 카테고리 추가 (기존 BudgetCategory.tsx 로직 + BudgetSetting 자동 업데이트)
        addCategory: async (formData: BudgetCategoryFormData) => {
          try {
            // TODO: 실제 API 엔드포인트로 교체
            // const response = await fetch('/api/budget-categories', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(formData)
            // });
            // const newCategory = await response.json();
            
            // 임시: 로컬 상태 업데이트 (기존 코드와 동일)
            const newCategory: BudgetCategory = {
              id: Date.now(), // 간단한 ID 생성
              icon: '📝', // 기본 아이콘
              ...formData
            }

            set((state) => {
              const updatedCategories = [...state.categories, newCategory]
              const newCalculatedTotal = updatedCategories.reduce((sum, cat) => sum + cat.total, 0)
              const newCalculatedUsed = updatedCategories.reduce((sum, cat) => sum + cat.used, 0)
              
              return {
                categories: updatedCategories,
                budgetSettings: {
                  ...state.budgetSettings,
                  totalBudget: newCalculatedTotal,
                  marketAmount: newCalculatedUsed,
                  yearlyPurchase: newCalculatedTotal - newCalculatedUsed
                }
              }
            }, false, 'addCategory')

          } catch (error) {
            console.error('카테고리 추가 실패:', error)
            // TODO: 에러 처리 (토스트 메시지 등)
          }
        },

        // 카테고리 수정 (기존 BudgetCategory.tsx 로직 + BudgetSetting 자동 업데이트)
        updateCategory: async (id: number, formData: BudgetCategoryFormData) => {
          try {
            // TODO: 실제 API 엔드포인트로 교체
            // await fetch(`/api/budget-categories/${id}`, {
            //   method: 'PUT',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(formData)
            // });
            
            // 임시: 로컬 상태 업데이트 (기존 코드와 동일)
            set((state) => {
              const updatedCategories = state.categories.map(category =>
                category.id === id
                  ? { ...category, ...formData }
                  : category
              )
              
              const newCalculatedTotal = updatedCategories.reduce((sum, cat) => sum + cat.total, 0)
              const newCalculatedUsed = updatedCategories.reduce((sum, cat) => sum + cat.used, 0)
              
              return {
                categories: updatedCategories,
                budgetSettings: {
                  ...state.budgetSettings,
                  totalBudget: newCalculatedTotal,
                  marketAmount: newCalculatedUsed,
                  yearlyPurchase: newCalculatedTotal - newCalculatedUsed
                }
              }
            }, false, 'updateCategory')

          } catch (error) {
            console.error('카테고리 수정 실패:', error)
            // TODO: 에러 처리
          }
        },

        // 카테고리 삭제 (기존 BudgetCategory.tsx 로직 + BudgetSetting 자동 업데이트)
        deleteCategory: async (id: number) => {
          try {
            // TODO: 실제 API 엔드포인트로 교체
            // await fetch(`/api/budget-categories/${id}`, {
            //   method: 'DELETE'
            // });
            
            // 임시: 로컬 상태 업데이트 (기존 코드와 동일)
            set((state) => {
              const updatedCategories = state.categories.filter(category => category.id !== id)
              const newCalculatedTotal = updatedCategories.reduce((sum, cat) => sum + cat.total, 0)
              const newCalculatedUsed = updatedCategories.reduce((sum, cat) => sum + cat.used, 0)
              
              return {
                categories: updatedCategories,
                budgetSettings: {
                  ...state.budgetSettings,
                  totalBudget: newCalculatedTotal,
                  marketAmount: newCalculatedUsed,
                  yearlyPurchase: newCalculatedTotal - newCalculatedUsed
                }
              }
            }, false, 'deleteCategory')

          } catch (error) {
            console.error('카테고리 삭제 실패:', error)
            // TODO: 에러 처리
          }
        },

      }),
      {
        name: 'budget-storage',
        // loading은 저장하지 않음 (항상 초기화시 true로 시작)
        partialize: (state) => ({
          categories: state.categories,
          budgetSettings: state.budgetSettings, // BudgetSetting 값들도 저장
        }),
      }
    ),
    {
      name: 'budget-store',
    }
  )
)

// 선택적 구독을 위한 selector들
export const selectCategories = (state: BudgetStore) => state.categories
export const selectLoading = (state: BudgetStore) => state.loading
export const selectBudgetSettings = (state: BudgetStore) => state.budgetSettings
export const selectCalculatedTotalBudget = (state: BudgetStore) => state.calculatedTotalBudget
export const selectCalculatedTotalUsed = (state: BudgetStore) => state.calculatedTotalUsed
export const selectCalculatedRemainingBudget = (state: BudgetStore) => state.calculatedRemainingBudget