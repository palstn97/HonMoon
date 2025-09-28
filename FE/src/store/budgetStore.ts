// budgetStore.ts
import { create } from 'zustand';

export interface Budget {
  id: number;
  category: string;
  spent: number;
  total: number;
}

interface BudgetStore {
  budgets: Budget[];
  
  // Actions
  setBudgets: (budgets: Budget[]) => void;
  updateBudget: (id: number, updates: Partial<Budget>) => void;
  addBudget: (budget: Omit<Budget, 'id'>) => void;
  deleteBudget: (id: number) => void;
  
  // Computed values
  getTotalBudget: () => number;
  getTotalSpent: () => number;
  getRemainingBudget: () => number;
}

export const useBudgetStore = create<BudgetStore>((set, get) => ({
  budgets: [
    { id: 1, category: '웨딩홀', spent: 0, total: 0 },
    { id: 2, category: '스튜디오', spent: 0, total: 0 },
    { id: 3, category: '드레스', spent: 0, total: 0 },
    { id: 4, category: '메이크업', spent: 0, total: 0 },
    { id: 5, category: '상견례', spent: 0, total: 0 },
    { id: 6, category: '웨딩밴드', spent: 0, total: 0 },
    { id: 7, category: '예복', spent: 0, total: 0 },
    { id: 8, category: '청첩장', spent: 0, total: 0 },
    { id: 9, category: '답례품', spent: 0, total: 0 },
  ],
  
  setBudgets: (budgets) => set({ budgets }),
  
  updateBudget: (id, updates) =>
    set((state) => ({
      budgets: state.budgets.map((budget) =>
        budget.id === id ? { ...budget, ...updates } : budget
      ),
    })),
  
  addBudget: (budget) =>
    set((state) => ({
      budgets: [...state.budgets, { ...budget, id: Date.now() }],
    })),
  
  deleteBudget: (id) =>
    set((state) => ({
      budgets: state.budgets.filter((budget) => budget.id !== id),
    })),
  
  // Computed values
  getTotalBudget: () => {
    const { budgets } = get();
    return budgets.reduce((sum, budget) => sum + budget.total, 0);
  },
  
  getTotalSpent: () => {
    const { budgets } = get();
    return budgets.reduce((sum, budget) => sum + budget.spent, 0);
  },
  
  getRemainingBudget: () => {
    const { getTotalBudget, getTotalSpent } = get();
    return getTotalBudget() - getTotalSpent();
  },
}));
