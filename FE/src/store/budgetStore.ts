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
  Importance,
} from '../types/budget';

// API 기본 URL - 프록시 사용으로 빈 문자열
const API_BASE_URL = '';

// 토큰 찾기 유틸리티 함수
const getToken = (): string | null => {
  let token = localStorage.getItem('token') || 
             localStorage.getItem('authToken') ||
             localStorage.getItem('accessToken');

  if (!token) {
    try {
      const userStorage = localStorage.getItem('user-storage');
      if (userStorage) {
        const parsed = JSON.parse(userStorage);
        token = parsed?.state?.token || parsed?.token || null;
      }
    } catch {
      // ignore JSON parse error
    }
  }
  return token;
};

// coupleId 조회 유틸리티 함수 - 저장된 정보에서 가져오기
const getCoupleId = (): number | null => {
  try {
    // 1. localStorage에서 직접 찾기
    let coupleId = localStorage.getItem('coupleId');
    
    if (coupleId) {
      return parseInt(coupleId);
    }

    // 2. user-storage에서 찾기
    const userStorage = localStorage.getItem('user-storage');
    if (userStorage) {
      const parsed = JSON.parse(userStorage);
      coupleId = parsed?.state?.coupleId || parsed?.coupleId;
      if (coupleId) {
        return parseInt(coupleId.toString());
      }
    }

    // 3. checklist-storage에서 찾기 (ChecklistStore에서 persist로 저장한 것)
    const checklistStorage = localStorage.getItem('checklist-storage');
    if (checklistStorage) {
      const parsed = JSON.parse(checklistStorage);
      coupleId = parsed?.state?.coupleId || parsed?.coupleId;
      if (coupleId) {
        return parseInt(coupleId.toString());
      }
    }

    console.warn('저장된 coupleId를 찾을 수 없습니다.');
    return null;
  } catch (error) {
    console.error('coupleId 조회 실패:', error);
    return null;
  }
};

// ========== 유틸리티 함수들 ==========

// 중요도에 따른 색상 매핑
export const importanceToColor = (importance: Importance) => {
  const colorMap = {
    REQUIRED: 'red' as const,
    IMPORTANT: 'yellow' as const,
    OPTIONAL: 'green' as const,
  };
  return colorMap[importance] || 'yellow';
};

// 카테고리 이름에 따른 아이콘 매핑
const categoryToIcon = (categoryName: string) => {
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
    // 초기화 (자동으로 coupleId 조회하고 데이터 로딩)
    initialize: () => Promise<void>;
    
    // coupleId 설정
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
        // 초기화 (저장된 coupleId 사용)
        initialize: async () => {
          console.log('Budget Store 초기화 시작...');
          set({ loading: { isLoading: true, error: null } });
          
          try {
            // 1단계: 저장된 coupleId 조회
            console.log('1단계: 저장된 coupleId 조회 중...');
            const coupleId = getCoupleId(); // 동기 함수로 변경
            console.log('조회된 coupleId:', coupleId);
            
            if (!coupleId) {
              throw new Error('저장된 커플 정보를 찾을 수 없습니다. 로그인이 필요하거나 체크리스트를 먼저 설정해주세요.');
            }
            
            // 2단계: coupleId 설정
            set({ coupleId });
            console.log('coupleId 스토어에 설정 완료');
            
            // 3단계: 체크리스트와 예산 데이터 병렬 로딩
            console.log('3단계: 체크리스트와 예산 데이터 로딩 중...');
            await Promise.all([
              get().actions.fetchChecklists(),
              get().actions.fetchBudgets()
            ]);
            
            // 4단계: 통계 계산
            console.log('4단계: 통계 계산 중...');
            get().actions.calculateStats();
            
            console.log('Budget Store 초기화 완료!');
          } catch (error: any) {
            console.error('Budget Store 초기화 실패:', error);
            set({
              loading: { isLoading: false, error: error.message || '초기화 실패' },
            });
          } finally {
            set((state) => ({
              loading: { ...state.loading, isLoading: false },
            }));
          }
        },

        // coupleId 설정
        setCoupleId: (coupleId: number) => {
          console.log('setCoupleId 호출:', coupleId);
          set({ coupleId });
        },

        // 체크리스트 조회 - 임시로 하드코딩된 데이터 사용
        fetchChecklists: async () => {
          const { coupleId } = get();
          console.log('fetchChecklists - coupleId:', coupleId);
          
          if (!coupleId) {
            console.warn('coupleId가 없어서 체크리스트를 조회할 수 없습니다.');
            return;
          }

          try {
            // 임시 하드코딩된 체크리스트 데이터
            const mockChecklistData = [
              {
                id: 1,
                categoryId: 1,
                categoryName: "웨딩홀",
                isCompleted: false,
                importance: "REQUIRED"
              },
              {
                id: 2,
                categoryId: 2,
                categoryName: "스튜디오",
                isCompleted: false,
                importance: "IMPORTANT"
              },
              {
                id: 3,
                categoryId: 3,
                categoryName: "드레스",
                isCompleted: true,
                importance: "REQUIRED"
              },
              {
                id: 4,
                categoryId: 4,
                categoryName: "메이크업",
                isCompleted: false,
                importance: "OPTIONAL"
              }
            ];

            console.log('임시 체크리스트 데이터 사용:', mockChecklistData);

            // ChecklistResponseDto로 변환
            const checklists: ChecklistResponseDto[] = mockChecklistData.map((item: any) => ({
              id: item.id,
              categoryId: item.categoryId,
              categoryName: item.categoryName,
              isCompleted: item.isCompleted || false,
              importance: item.importance || 'IMPORTANT',
            }));

            const categoryOptions = checklists.map(checklistToCategoryOption);
            
            console.log('처리된 체크리스트:', checklists);
            console.log('생성된 카테고리 옵션:', categoryOptions);
            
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
          console.log(`체크리스트 업데이트: ${id} -> ${isCompleted}`);
          
          try {
            const { checklists } = get();
            const checklist = checklists.find(item => item.id === id);
            
            if (checklist) {
              const token = getToken();
              if (!token) {
                throw new Error('인증 토큰이 없습니다.');
              }

              const response = await fetch(`${API_BASE_URL}/api/checklist/${id}`, {
                method: 'PUT',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                  categoryId: checklist.categoryId,
                  isCompleted,
                  importance: checklist.importance,
                }),
              });

              if (!response.ok) {
                throw new Error(`서버 오류: ${response.status}`);
              }

              // 로컬 상태 업데이트
              const updatedChecklists = checklists.map(item =>
                item.id === id ? { ...item, isCompleted } : item
              );
              
              set({ checklists: updatedChecklists });
              get().actions.calculateStats();
              
              console.log('체크리스트 업데이트 완료');
            }
          } catch (error: any) {
            console.error('체크리스트 업데이트 실패:', error);
            set({ 
              loading: { isLoading: false, error: error.message || '체크리스트 업데이트 실패' }
            });
          }
        },

        // 예산 목록 조회
        fetchBudgets: async () => {
          const { coupleId } = get();
          console.log('fetchBudgets - coupleId:', coupleId);
          
          if (!coupleId) {
            console.warn('coupleId가 없어서 예산 목록을 조회할 수 없습니다.');
            set({ 
              loading: { isLoading: false, error: 'coupleId가 설정되지 않았습니다.' }
            });
            return;
          }

          try {
            const token = getToken();
            if (!token) {
              throw new Error('인증 토큰이 없습니다. 로그인이 필요합니다.');
            }

            console.log(`예산 목록 API 호출: /api/budget/list/${coupleId}`);
            const response = await fetch(`${API_BASE_URL}/api/budget/list/${coupleId}`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
            });

            if (!response.ok) {
              throw new Error(`서버 오류: ${response.status}`);
            }

            const budgetData = await response.json();
            console.log('예산 목록 API 응답:', budgetData);
            
            const budgetsArray = Array.isArray(budgetData) ? budgetData : [];

            // 체크리스트 정보도 함께 추출
            const checklists: ChecklistResponseDto[] = budgetsArray.map((budget: any) => ({
              id: budget.checklistId || budget.id,
              categoryId: budget.checklistId || budget.id,
              categoryName: budget.categoryName,
              isCompleted: budget.isCompleted || false,
              importance: budget.importance || 'IMPORTANT',
            }));

            // BudgetListItem으로 변환
            const budgets: BudgetListItem[] = budgetsArray.map((budget: any) => {
              const checklist = checklists.find(c => c.id === budget.checklistId);
              return budgetResponseToBudgetItem(budget, checklist);
            });

            const categoryOptions = checklists.map(checklistToCategoryOption);

            console.log('처리된 예산 목록:', budgets);
            console.log('처리된 체크리스트:', checklists);
            console.log('처리된 카테고리 옵션:', categoryOptions);

            set({ 
              budgets,
              checklists,
              categoryOptions,
            });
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
          if (!coupleId) {
            throw new Error('커플 ID가 설정되지 않았습니다.');
          }

          try {
            const token = getToken();
            if (!token) {
              throw new Error('인증 토큰이 없습니다.');
            }

            console.log('예산 생성 요청:', data);
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            const response = await fetch(`${API_BASE_URL}/api/budget/one`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
              body: JSON.stringify({
                coupleId,
                checklistId: data.checklistId,
                total: data.total,
                spentAmount: 0,
              }),
            });

            if (!response.ok) {
              throw new Error(`서버 오류: ${response.status}`);
            }
            
            console.log('예산 생성 완료');
            // 목록 새로고침
            await get().actions.fetchBudgets();
            get().actions.calculateStats();
          } catch (error: any) {
            console.error('예산 생성 실패:', error);
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 예산 수정
        updateBudget: async (budgetId: number, data: Partial<BudgetCreateFormData>) => {
          const { coupleId } = get();
          if (!coupleId) {
            throw new Error('커플 ID가 설정되지 않았습니다.');
          }

          try {
            const token = getToken();
            if (!token) {
              throw new Error('인증 토큰이 없습니다.');
            }

            console.log('예산 수정 요청:', { budgetId, data });
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            const response = await fetch(`${API_BASE_URL}/api/budget/${budgetId}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
              body: JSON.stringify({
                coupleId,
                checklistId: data.checklistId!,
                total: data.total!,
                spentAmount: 0,
              }),
            });

            if (!response.ok) {
              throw new Error(`서버 오류: ${response.status}`);
            }
            
            console.log('예산 수정 완료');
            await get().actions.fetchBudgets();
            get().actions.calculateStats();
          } catch (error: any) {
            console.error('예산 수정 실패:', error);
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 예산 삭제
        deleteBudget: async (budgetId: number) => {
          try {
            const token = getToken();
            if (!token) {
              throw new Error('인증 토큰이 없습니다.');
            }

            console.log('예산 삭제 요청:', budgetId);
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            const response = await fetch(`${API_BASE_URL}/api/budget/${budgetId}`, {
              method: 'DELETE',
              headers: {
                'Authorization': `Bearer ${token}`,
              },
            });

            if (!response.ok) {
              throw new Error(`서버 오류: ${response.status}`);
            }
            
            console.log('예산 삭제 완료');
            // 로컬 상태에서 제거
            const { budgets } = get();
            set({ budgets: budgets.filter(b => b.id !== budgetId) });
            get().actions.calculateStats();
          } catch (error: any) {
            console.error('예산 삭제 실패:', error);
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
            const token = getToken();
            if (!token) {
              throw new Error('인증 토큰이 없습니다. 로그인이 필요합니다.');
            }

            console.log(`지출 내역 조회: /api/budget/expense/list/${budgetId}`);
            const response = await fetch(`${API_BASE_URL}/api/budget/expense/list/${budgetId}`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
            });

            if (!response.ok) {
              throw new Error(`서버 오류: ${response.status}`);
            }

            const expenseData = await response.json();
            console.log('지출 내역 API 응답:', expenseData);
            
            const expensesArray = Array.isArray(expenseData) ? expenseData : [];

            // ExpenseItem으로 변환
            const expenses: ExpenseItem[] = expensesArray.map((expense: any) => ({
              id: expense.id,
              budgetId: expense.budgetId,
              categoryName: '기타', // API에 카테고리 정보가 없어서 기본값
              amount: expense.expense,
              details: expense.details,
              date: expense.createdAt,
              status: '완료' as const,
              transactionUniqueNo: expense.transactionUniqueNo,
            }));

            console.log('처리된 지출 내역:', expenses);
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
            const token = getToken();
            if (!token) {
              throw new Error('인증 토큰이 없습니다.');
            }

            console.log('지출 생성 요청:', data);
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            const response = await fetch(`${API_BASE_URL}/api/budget/expense`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
              body: JSON.stringify({
                budgetId: data.budgetId,
                expense: data.amount,
                details: data.details,
              }),
            });

            if (!response.ok) {
              throw new Error(`서버 오류: ${response.status}`);
            }
            
            console.log('지출 생성 완료');
            // 지출 목록 새로고침
            await get().actions.fetchExpenses(data.budgetId);
            // 예산 목록도 새로고침 (지출 금액 반영)
            await get().actions.fetchBudgets();
            get().actions.calculateStats();
          } catch (error: any) {
            console.error('지출 생성 실패:', error);
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 지출 수정
        updateExpense: async (expenseId: number, data: Partial<ExpenseCreateFormData>) => {
          try {
            const token = getToken();
            if (!token) {
              throw new Error('인증 토큰이 없습니다.');
            }

            console.log('지출 수정 요청:', { expenseId, data });
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            const response = await fetch(`${API_BASE_URL}/api/budget/expense/${expenseId}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
              body: JSON.stringify({
                budgetId: data.budgetId!,
                expense: data.amount!,
                details: data.details!,
              }),
            });

            if (!response.ok) {
              throw new Error(`서버 오류: ${response.status}`);
            }
            
            console.log('지출 수정 완료');
            if (data.budgetId) {
              await get().actions.fetchExpenses(data.budgetId);
              await get().actions.fetchBudgets();
              get().actions.calculateStats();
            }
          } catch (error: any) {
            console.error('지출 수정 실패:', error);
            throw error;
          } finally {
            set((state) => ({ loading: { ...state.loading, isLoading: false } }));
          }
        },

        // 지출 삭제
        deleteExpense: async (expenseId: number) => {
          try {
            const token = getToken();
            if (!token) {
              throw new Error('인증 토큰이 없습니다.');
            }

            console.log('지출 삭제 요청:', expenseId);
            set((state) => ({ loading: { ...state.loading, isLoading: true } }));
            
            const response = await fetch(`${API_BASE_URL}/api/budget/expense/${expenseId}`, {
              method: 'DELETE',
              headers: {
                'Authorization': `Bearer ${token}`,
              },
            });

            if (!response.ok) {
              throw new Error(`서버 오류: ${response.status}`);
            }
            
            console.log('지출 삭제 완료');
            // 로컬 상태에서 제거
            const { expenses } = get();
            set({ expenses: expenses.filter(e => e.id !== expenseId) });
            
            // 예산 목록 새로고침
            await get().actions.fetchBudgets();
            get().actions.calculateStats();
          } catch (error: any) {
            console.error('지출 삭제 실패:', error);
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

          console.log('통계 계산 완료:', stats);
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