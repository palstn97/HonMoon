// src/stores/budgetStore.ts
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { budgetApi } from '../api/budgetApi';
import type { BudgetDto } from '../api/budgetApi';

export interface BudgetState {
  budgets: BudgetDto[];
  coupleId: number | null;
  loading: boolean;
  error: string | null;
  actions: {
    setCoupleId: (coupleId: number) => void;
    fetchBudgets: () => Promise<void>;
    createBudget: (data: Omit<BudgetDto, 'coupleId'>) => Promise<void>;
    updateBudget: (id: number, data: Omit<BudgetDto, 'coupleId'>) => Promise<void>;
    deleteBudget: (id: number) => Promise<void>;
  };
}

export const useBudgetStore = create<BudgetState>()(
  devtools((set, get) => ({
    budgets: [],
    coupleId: null,
    loading: false,
    error: null,

    actions: {
      // coupleId 세팅
      setCoupleId: (coupleId: number) => set({ coupleId }),

      // 예산 목록 조회
      fetchBudgets: async () => {
        const { coupleId } = get();
        if (!coupleId) {
          set({ error: 'coupleId가 없습니다.' });
          return;
        }
        set({ loading: true, error: null });
        try {
          const data = await budgetApi.getBudgetList(coupleId);
          set({ budgets: data });
        } catch (err: any) {
          set({ error: err.message || '예산 조회 실패' });
        } finally {
          set({ loading: false });
        }
      },

      // 예산 등록
      createBudget: async (data) => {
        const { coupleId } = get();
        if (!coupleId) throw new Error('coupleId가 없습니다.');
        set({ loading: true, error: null });
        try {
          await budgetApi.createBudget({ ...data, coupleId });
          await get().actions.fetchBudgets();
        } catch (err: any) {
          set({ error: err.message || '예산 등록 실패' });
        } finally {
          set({ loading: false });
        }
      },

      // 예산 수정
      updateBudget: async (id, data) => {
        const { coupleId } = get();
        if (!coupleId) throw new Error('coupleId가 없습니다.');
        set({ loading: true, error: null });
        try {
          await budgetApi.updateBudget(id, { ...data, coupleId });
          await get().actions.fetchBudgets();
        } catch (err: any) {
          set({ error: err.message || '예산 수정 실패' });
        } finally {
          set({ loading: false });
        }
      },

      // 예산 삭제
      deleteBudget: async (id) => {
        set({ loading: true, error: null });
        try {
          await budgetApi.deleteBudget(id);
          await get().actions.fetchBudgets();
        } catch (err: any) {
          set({ error: err.message || '예산 삭제 실패' });
        } finally {
          set({ loading: false });
        }
      },
    },
  }))
);
