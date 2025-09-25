import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { BudgetStore, BudgetCategory, BudgetCategoryFormData } from '../types/budget'
import { budgetApiService, mapChecklistToBudgetCategory } from '../types/budget'

// 백업용 더미 데이터 (API 실패 시 사용)
const fallbackCategories: BudgetCategory[] = [
  {
    id: 1,
    checklistId: 1,
    categoryName: '드레스',
    icon: '👰',
    title: '드레스',
    used: 800000,
    total: 3000000,
    color: 'red'
  },
  {
    id: 2,
    checklistId: 2,
    categoryName: '스튜디오',
    icon: '📸',
    title: '스튜디오',
    used: 1800000,
    total: 2500000,
    color: 'yellow'
  },
  {
    id: 3,
    checklistId: 3,
    categoryName: '메이크업',
    icon: '💄',
    title: '메이크업',
    used: 900000,
    total: 1500000,
    color: 'yellow'
  },
  {
    id: 4,
    checklistId: 4,
    categoryName: '신혼여행',
    icon: '✈️',
    title: '신혼여행',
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
        error: null,

        // BudgetSetting에서 개별 관리하는 값들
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

        setError: (error: string | null) => set({ error }, false, 'setError'),

        setCategories: (categories: BudgetCategory[]) => set({ categories }, false, 'setCategories'),

        // BudgetSetting 개별 값 수정
        updateBudgetSetting: (key, value) => set((state) => ({
          budgetSettings: {
            ...state.budgetSettings,
            [key]: value
          }
        }), false, 'updateBudgetSetting'),

        // 단순화된 API로 카테고리 데이터 로드
        fetchCategories: async () => {
          set({ loading: true, error: null }, false, 'fetchCategories/start')
          
          try {
            // 1. 체크리스트만 조회
            const checklists = await budgetApiService.getChecklists()
            
            // 2. 체크리스트를 Budget 카테고리로 변환 (예산은 기본값 0)
            const categories = checklists.map(checklist => 
              mapChecklistToBudgetCategory(checklist, 0, 0)
            )
            
            set({ 
              categories, 
              loading: false,
              error: null
            }, false, 'fetchCategories/success')
            
            // 카테고리 로드 후 BudgetSetting 값들을 계산된 값으로 자동 업데이트
            const calculatedTotalBudget = categories.reduce((sum, cat) => sum + cat.total, 0)
            const calculatedTotalUsed = categories.reduce((sum, cat) => sum + cat.used, 0)
            
            set((state) => ({
              budgetSettings: {
                ...state.budgetSettings,
                totalBudget: calculatedTotalBudget,
                marketAmount: calculatedTotalUsed,
                yearlyPurchase: calculatedTotalBudget - calculatedTotalUsed,
                completedItems: {
                  completed: categories.filter(cat => cat.isCompleted).length,
                  total: categories.length
                }
              }
            }), false, 'updateBudgetSettings/calculated')
            
          } catch (error) {
            console.error('체크리스트 조회 실패, 백업 데이터 사용:', error)
            
            // API 실패 시 백업 데이터 사용
            set({ 
              categories: fallbackCategories, 
              loading: false,
              error: error instanceof Error ? error.message : 'Failed to fetch categories'
            }, false, 'fetchCategories/fallback')
            
            // 백업 데이터로 BudgetSetting 업데이트
            const calculatedTotalBudget = fallbackCategories.reduce((sum, cat) => sum + cat.total, 0)
            const calculatedTotalUsed = fallbackCategories.reduce((sum, cat) => sum + cat.used, 0)
            
            set((state) => ({
              budgetSettings: {
                ...state.budgetSettings,
                totalBudget: calculatedTotalBudget,
                marketAmount: calculatedTotalUsed,
                yearlyPurchase: calculatedTotalBudget - calculatedTotalUsed,
                completedItems: {
                  completed: fallbackCategories.filter(cat => cat.isCompleted).length,
                  total: fallbackCategories.length
                }
              }
            }), false, 'updateBudgetSettings/fallback')
          }
        },

        // 카테고리 추가 (로컬에서만)
        addCategory: (categoryData: BudgetCategoryFormData) => {
          const newCategory: BudgetCategory = {
            id: Date.now(), // 임시 ID
            checklistId: Date.now(),
            categoryName: categoryData.title,
            icon: '📝', // 기본 아이콘
            title: categoryData.title,
            used: categoryData.used,
            total: categoryData.total,
            color: categoryData.color,
            importance: 'OPTIONAL', // 기본값
            isCompleted: false
          }
          
          set((state) => ({
            categories: [...state.categories, newCategory]
          }), false, 'addCategory/local')
        },

        // 카테고리 수정 (로컬에서만)
        updateCategory: (id: number, categoryData: Partial<BudgetCategory>) => {
          set((state) => ({
            categories: state.categories.map(category =>
              category.id === id
                ? { ...category, ...categoryData }
                : category
            )
          }), false, 'updateCategory/local')
          
          // BudgetSetting 자동 업데이트
          const categories = get().categories
          const calculatedTotalBudget = categories.reduce((sum, cat) => sum + cat.total, 0)
          const calculatedTotalUsed = categories.reduce((sum, cat) => sum + cat.used, 0)
          
          set((state) => ({
            budgetSettings: {
              ...state.budgetSettings,
              totalBudget: calculatedTotalBudget,
              marketAmount: calculatedTotalUsed,
              yearlyPurchase: calculatedTotalBudget - calculatedTotalUsed,
              completedItems: {
                completed: categories.filter(cat => cat.isCompleted).length,
                total: categories.length
              }
            }
          }), false, 'updateBudgetSettings/afterUpdate')
        },

        // 카테고리 삭제 (로컬에서만)
        deleteCategory: (id: number) => {
          set((state) => ({
            categories: state.categories.filter(category => category.id !== id)
          }), false, 'deleteCategory/local')
          
          // BudgetSetting 자동 업데이트
          const categories = get().categories
          const calculatedTotalBudget = categories.reduce((sum, cat) => sum + cat.total, 0)
          const calculatedTotalUsed = categories.reduce((sum, cat) => sum + cat.used, 0)
          
          set((state) => ({
            budgetSettings: {
              ...state.budgetSettings,
              totalBudget: calculatedTotalBudget,
              marketAmount: calculatedTotalUsed,
              yearlyPurchase: calculatedTotalBudget - calculatedTotalUsed,
              completedItems: {
                completed: categories.filter(cat => cat.isCompleted).length,
                total: categories.length
              }
            }
          }), false, 'updateBudgetSettings/afterDelete')
        },

      }),
      {
        name: 'budget-storage',
        // loading과 error는 저장하지 않음
        partialize: (state) => ({
          categories: state.categories,
          budgetSettings: state.budgetSettings,
        }),
      }
    ),
    {
      name: 'budget-store',
    }
  )
)

// 기존 selector들
export const selectCategories = (state: BudgetStore) => state.categories
export const selectLoading = (state: BudgetStore) => state.loading
export const selectError = (state: BudgetStore) => state.error
export const selectBudgetSettings = (state: BudgetStore) => state.budgetSettings
export const selectCalculatedTotalBudget = (state: BudgetStore) => state.calculatedTotalBudget
export const selectCalculatedTotalUsed = (state: BudgetStore) => state.calculatedTotalUsed
export const selectCalculatedRemainingBudget = (state: BudgetStore) => state.calculatedRemainingBudget