// src/stores/budgetStore.ts

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type {
  BudgetListItem,
  ChecklistResponseDto,
  BudgetStats,
  BudgetSettings,
  CategoryOption,
  ExpenseItem,
  BudgetCreateFormData,
  ExpenseCreateFormData,
  LoadingState,
  ImportanceToColor,
  CategoryToIcon,
} from '../types/budget';
// import 수정 - type 제거하고 실제 값 import
import { budgetApi, expenseApi, checklistApi, } from '../api/budgetApi';

// ========== 유틸리티 함수들 ==========

// 중요도에 따른 색상 매핑
const importanceToColor: ImportanceToColor = (importance) => {
  const colorMap = {
    REQUIRED: 'red' as const,
    IMPORTANT: 'yellow' as const,
    OPTIONAL: 'green' as const,
  };
  return colorMap[importance] || 'yellow';
};

// 카테고리 이름에 따른 아이콘 매핑
const categoryToIcon: CategoryToIcon = (categoryName) => {
  const iconMap: Record<string, string> = {
    '웨딩홀': '💒',
    '스튜디오': '📸',
    '드레스': '👰',
    '메이크업': '💄',
    '음식': '🍽️',
    '플라워': '💐',
    '교통': '🚗',
    '기타': '🎁',
  };
  return iconMap[categoryName] || '📝';
};

// 체크리스트를 카테고리 옵션으로 변환
const checklistToCategoryOption = (checklist: ChecklistResponseDto): CategoryOption => ({
  id: checklist.categoryId,
  name: checklist.categoryName,
  icon: categoryToIcon(checklist.categoryName),
  importance: checklist.importance,
  isCompleted: checklist.isCompleted,
});

// API 응답을 BudgetListItem으로 변환
const budgetResponseToBudgetItem = (budgetResponse: any, checklist?: ChecklistResponseDto): BudgetListItem => {
  const total = budgetResponse.total || 0;
  const spentAmount = budgetResponse.spentAmount || 0;
  const remainingAmount = Math.max(total - spentAmount, 0);
  const percentage = total > 0 ? Math.round((spentAmount / total) * 100) : 0;

  return {
    id: budgetResponse.id,
    checklistId: budgetResponse.checklistId,
    categoryName: budgetResponse.categoryName || checklist?.categoryName || '기타',
    icon: categoryToIcon(budgetResponse.categoryName || checklist?.categoryName || '기타'),
    total,
    spentAmount,
    remainingAmount,
    percentage,
    importance: checklist?.importance || 'IMPORTANT',
    isCompleted: checklist?.isCompleted || false,
    color: importanceToColor(checklist?.importance || 'IMPORTANT'),
  };
};

// ========== 스토어 인터페이스 정의 ==========
interface BudgetState {
  // 기본 데이터
  budgets: BudgetListItem[];
  checklists: ChecklistResponseDto[];
  expenses: ExpenseItem[];
  categoryOptions: CategoryOption[];
  
  // 통계 및 설정
  stats: BudgetStats;
  settings: BudgetSettings;
  
  // 로딩 상태
  loading: LoadingState;
  
  // 현재 선택된 데이터
  selectedBudget: BudgetListItem | null;
  coupleId: number | null;

  // 액션들
  actions: {
    // 초기화
    initialize: (coupleId: number) => Promise<void>;
    setCoupleId: (coupleId: number) => void;
    
    // 체크리스트 관련
    fetchChecklists: () => Promise<void>;
    updateChecklistItem: (id: number, isCompleted: boolean) => Promise<void>;
    
    // 예산 관련
    fetchBudgets: () => Promise<void>;
    createBudget: (data: BudgetCreateFormData) => Promise<void>;
    updateBudget: (budgetId: number, data: Partial<BudgetCreateFormData>) => Promise<void>;
    deleteBudget: (budgetId: number) => Promise<void>;
    
    // 지출 관련
    fetchExpenses: (budgetId?: number) => Promise<void>;
    createExpense: (data: ExpenseCreateFormData) => Promise<void>;
    updateExpense: (expenseId: number, data: Partial<ExpenseCreateFormData>) => Promise<void>;
    deleteExpense: (expenseId: number) => Promise<void>;
    
    // 설정 관련
    updateBudgetSetting: (key: keyof BudgetSettings, value: number | { completed: number; total: number }) => void;
    
    // 유틸리티
    calculateStats: () => void;
    clearError: () => void;
    setLoading: (loading: boolean) => void;
    selectBudget: (budget: BudgetListItem | null) => void;
  };
}

// ========== Zustand 스토어 생성 ==========
export const useBudgetStore = create<BudgetState>()(
  devtools(
    (set, get) => ({
      // 초기 상태
      budgets: [],
      checklists: [],
      expenses: [],
      categoryOptions: [],
      
      stats: {
        totalBudget: 0,
        totalSpent: 0,
        totalRemaining: 0,
        completedCategories: 0,
        totalCategories: 0,
        budgetUtilizationRate: 0,
      },
      
      settings: {
        totalBudget: 0,
        marketAmount: 0,
        yearlyPurchase: 0,
        completedItems: { completed: 0, total: 0 },
      },
      
      loading: {
        isLoading: false,
        error: null,
      },
      
      selectedBudget: null,
      coupleId: null,

      // 액션들
      actions: {
        // 초기화 (페이지 로드 시 호출)
        initialize: async (coupleId: number) => {
          set({ coupleId, loading: { isLoading: true, error: null } });
          try {
            await Promise.all([
              get().actions.fetchChecklists(),
              get().actions.fetchBudgets(),
            ]);
            get().actions.calculateStats();
          } catch (error: any) {
            set(() => ({
              loading: { isLoading: false, error: error.message },
            }));
          } finally {
            set((state) => ({
              loading: { ...state.loading, isLoading: false },
            }));
          }
        },

        setCoupleId: (coupleId: number) => {
          set({ coupleId });
        },

        // 체크리스트 조회
        fetchChecklists: async () => {
          try {
            const checklists = await checklistApi.getChecklists();
            const categoryOptions = checklists.map(checklistToCategoryOption);
            
            set({ 
              checklists,
              categoryOptions,
            });
          } catch (error: any) {
            console.error('체크리스트 로드 실패:', error);
            set({ 
              loading: { isLoading: false, error: error.message || '체크리스트 로드 실패' }
            });
          }
        },

        // 체크리스트 항목 완료 상태 업데이트
        updateChecklistItem: async (id: number, isCompleted: boolean) => {
          try {
            const { checklists } = get();
            const checklist = checklists.find(item => item.id === id);
            
            if (checklist) {
              await checklistApi.updateChecklist(id, {
                categoryId: checklist.categoryId,
                isCompleted,
                importance: checklist.importance,
              });
              
              // 로컬 상태 업데이트
              const updatedChecklists = checklists.map(item =>
                item.id === id ? { ...item, isCompleted } : item
              );
              
              set({ checklists: updatedChecklists });
              get().actions.calculateStats();
            }
          } catch (error: any) {
            console.error('체크리스트 업데이트 실패:', error);
          }
        },

        // 예산 목록 조회
        fetchBudgets: async () => {
          const { coupleId, checklists } = get();
          if (!coupleId) {
            console.warn('coupleId가 없어서 예산 목록을 조회할 수 없습니다.');
            return;
          }

          try {
            const response = await budgetApi.getBudgetList(coupleId);
            
            // API 응답 파싱
            let budgetData = [];
            try {
              budgetData = typeof response === 'string' ? JSON.parse(response) : response;
              if (!Array.isArray(budgetData)) {
                budgetData = [];
              }
            } catch (e) {
              console.warn('예산 데이터 파싱 실패:', e);
              budgetData = [];
            }

            // BudgetListItem으로 변환
            const budgets: BudgetListItem[] = budgetData.map((budget: any) => {
              const checklist = checklists.find(c => c.id === budget.checklistId);
              return budgetResponseToBudgetItem(budget, checklist);
            });

            set({ budgets });
          } catch (error: any) {
            console.error('예산 목록 조회 실패:', error);
            set({ 
              loading: { isLoading: false, error: error.message || '예산 목록 조회 실패' }
            });
          }
        },

        // 예산 생성
        createBudget: async (data: BudgetCreateFormData) => {
          const { coupleId } = get();
          if (!coupleId) throw new Error('커플 ID가 없습니다.');

          try {
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            await budgetApi.createBudget({
              coupleId,
              checklistId: data.checklistId,
              total: data.total,
              spentAmount: 0,
            });
            
            // 목록 새로고침
            await get().actions.fetchBudgets();
            get().actions.calculateStats();
          } catch (error: any) {
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 예산 수정
        updateBudget: async (budgetId: number, data: Partial<BudgetCreateFormData>) => {
          const { coupleId } = get();
          if (!coupleId) throw new Error('커플 ID가 없습니다.');

          try {
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            await budgetApi.updateBudget(budgetId, {
              coupleId,
              checklistId: data.checklistId!,
              total: data.total!,
              spentAmount: 0, // 기존 값 유지를 위해 0으로 설정
            });
            
            await get().actions.fetchBudgets();
            get().actions.calculateStats();
          } catch (error: any) {
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 예산 삭제
        deleteBudget: async (budgetId: number) => {
          try {
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            await budgetApi.deleteBudget(budgetId);
            
            // 로컬 상태에서 제거
            const { budgets } = get();
            set({ budgets: budgets.filter(b => b.id !== budgetId) });
            get().actions.calculateStats();
          } catch (error: any) {
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 지출 내역 조회
        fetchExpenses: async (budgetId?: number) => {
          if (!budgetId) {
            console.warn('budgetId가 없어서 지출 내역을 조회할 수 없습니다.');
            return;
          }

          try {
            const response = await expenseApi.getExpenseList(budgetId);
            
            let expenseData = [];
            try {
              expenseData = typeof response === 'string' ? JSON.parse(response) : response;
              if (!Array.isArray(expenseData)) {
                expenseData = [];
              }
            } catch (e) {
              console.warn('지출 데이터 파싱 실패:', e);
              expenseData = [];
            }

            // ExpenseItem으로 변환
            const expenses: ExpenseItem[] = expenseData.map((expense: any) => ({
              id: expense.id,
              budgetId: expense.budgetId,
              categoryName: '기타', // API에 카테고리 정보가 없어서 기본값
              amount: expense.expense,
              details: expense.details,
              date: expense.createdAt,
              status: '완료' as const,
              transactionUniqueNo: expense.transactionUniqueNo,
            }));

            set({ expenses });
          } catch (error: any) {
            console.error('지출 데이터 로드 실패:', error);
            // 에러가 발생해도 빈 배열로 설정하여 UI가 깨지지 않도록 함
            set({ expenses: [] });
          }
        },

        // 지출 생성
        createExpense: async (data: ExpenseCreateFormData) => {
          try {
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            await expenseApi.createExpense({
              budgetId: data.budgetId,
              expense: data.amount,
              details: data.details,
            });
            
            // 지출 목록 새로고침
            await get().actions.fetchExpenses(data.budgetId);
            // 예산 목록도 새로고침 (지출 금액 반영)
            await get().actions.fetchBudgets();
            get().actions.calculateStats();
          } catch (error: any) {
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 지출 수정
        updateExpense: async (expenseId: number, data: Partial<ExpenseCreateFormData>) => {
          try {
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            await expenseApi.updateExpense(expenseId, {
              budgetId: data.budgetId!,
              expense: data.amount!,
              details: data.details!,
            });
            
            if (data.budgetId) {
              await get().actions.fetchExpenses(data.budgetId);
              await get().actions.fetchBudgets();
              get().actions.calculateStats();
            }
          } catch (error: any) {
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 지출 삭제
        deleteExpense: async (expenseId: number) => {
          try {
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            await expenseApi.deleteExpense(expenseId);
            
            // 로컬 상태에서 제거
            const { expenses } = get();
            set({ expenses: expenses.filter(e => e.id !== expenseId) });
            
            // 예산 목록 새로고침
            await get().actions.fetchBudgets();
            get().actions.calculateStats();
          } catch (error: any) {
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 예산 설정 업데이트 (BudgetSetting 컴포넌트용)
        updateBudgetSetting: (key: keyof BudgetSettings, value: number | { completed: number; total: number }) => {
          set((state) => ({
            settings: {
              ...state.settings,
              [key]: value,
            },
          }));
        },

        // 통계 계산
        calculateStats: () => {
          const { budgets, checklists } = get();
          
          const stats: BudgetStats = {
            totalBudget: budgets.reduce((sum, b) => sum + b.total, 0),
            totalSpent: budgets.reduce((sum, b) => sum + b.spentAmount, 0),
            totalRemaining: budgets.reduce((sum, b) => sum + b.remainingAmount, 0),
            completedCategories: checklists.filter(c => c.isCompleted).length,
            totalCategories: checklists.length,
            budgetUtilizationRate: 0,
          };
          
          stats.budgetUtilizationRate = stats.totalBudget > 0 
            ? (stats.totalSpent / stats.totalBudget) * 100 
            : 0;

          // BudgetSettings도 업데이트
          const settings: BudgetSettings = {
            totalBudget: stats.totalBudget,
            marketAmount: stats.totalSpent,
            yearlyPurchase: stats.totalRemaining,
            completedItems: {
              completed: stats.completedCategories,
              total: stats.totalCategories,
            },
          };

          set({ stats, settings });
        },

        // 유틸리티
        clearError: () => {
          set((state) => ({
            loading: { ...state.loading, error: null },
          }));
        },

        setLoading: (isLoading: boolean) => {
          set((state) => ({
            loading: { ...state.loading, isLoading },
          }));
        },

        selectBudget: (budget: BudgetListItem | null) => {
          set({ selectedBudget: budget });
        },
      },
    }),
    {
      name: 'budget-store',
    }
  )
);

// ========== Selector 함수들 ==========
export const selectBudgets = (state: BudgetState) => state.budgets;
export const selectChecklists = (state: BudgetState) => state.checklists;
export const selectCategoryOptions = (state: BudgetState) => state.categoryOptions;
export const selectStats = (state: BudgetState) => state.stats;
export const selectSettings = (state: BudgetState) => state.settings;
export const selectLoading = (state: BudgetState) => state.loading.isLoading;
export const selectError = (state: BudgetState) => state.loading.error;
export const selectExpenses = (state: BudgetState) => state.expenses;
export const selectSelectedBudget = (state: BudgetState) => state.selectedBudget;

// 기존 코드와의 호환성을 위한 alias
export const selectBudgetSettings = selectSettings;
export const selectCategories = selectBudgets;