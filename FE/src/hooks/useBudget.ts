// src/hooks/useBudget.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchBudget, patchOverview, createCategory, updateCategory, deleteCategory } from '../services/budget.api';
import type { BudgetSnapshot, BudgetCategory } from '../types/budget';

// 1) 공통 타입 정의
type UpdateVars = {
  id: string;
  patch: Partial<Pick<BudgetCategory, 'title' | 'budget'>>;
};

type MutCtx = { prev?: BudgetSnapshot | undefined };

export function useBudget() {
  const qc = useQueryClient();

  const budget = useQuery<BudgetSnapshot>({
    queryKey: ['budget'],
    queryFn: fetchBudget,
    staleTime: 60_000,
  });

  // 총예산 수정
  const mSetTotal = useMutation<unknown, unknown, number>({
    mutationFn: (total) => patchOverview(total),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['budget'] }),
  });

  // 카테고리 생성
  const mCreate = useMutation({
    mutationFn: createCategory,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['budget'] }),
  });

  // 카테고리 수정 (낙관적 업데이트 포함)
  const mUpdate = useMutation<BudgetCategory, Error, UpdateVars, MutCtx>({
  mutationFn: ({ id, patch }) => updateCategory(id, patch),

  onMutate: async ({ id, patch }) => {
    await qc.cancelQueries({ queryKey: ['budget'] });
    const prev = qc.getQueryData<BudgetSnapshot>(['budget']);
    if (prev) {
      const copy: BudgetSnapshot = JSON.parse(JSON.stringify(prev));
      const target = copy.categories.find((c) => c.id === id);
      if (target) Object.assign(target, patch);
      qc.setQueryData(['budget'], copy);
    }
    return { prev };
  },

  // 이제 _err는 Error 타입으로 추론됨
  onError: (_err, _vars, ctx) => {
    if (ctx?.prev) qc.setQueryData(['budget'], ctx.prev);
  },

  onSettled: () => qc.invalidateQueries({ queryKey: ['budget'] }),
});


  // 카테고리 삭제
  const mDelete = useMutation<void, unknown, string>({
    mutationFn: (id) => deleteCategory(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['budget'] }),
  });

  return { budget, mSetTotal, mCreate, mUpdate, mDelete };
}
