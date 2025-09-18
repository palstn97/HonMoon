// src/services/budget.api.ts
import type { BudgetSnapshot, BudgetCategory } from '../types/budget';

export async function fetchBudget(): Promise<BudgetSnapshot> {
  const r = await fetch('/api/budget');
  if (!r.ok) throw new Error('예산을 불러오지 못했어요');
  return r.json();
}
export async function patchOverview(totalBudget: number) {
  const r = await fetch('/api/budget/overview', {
    method: 'PATCH', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ totalBudget })
  });
  if (!r.ok) throw new Error('총예산 수정 실패');
  return r.json();
}
export async function createCategory(payload: { key: string; title: string; budget: number }) {
  const r = await fetch('/api/budget/categories', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify(payload)
  });
  if (!r.ok) throw new Error('카테고리 생성 실패');
  return r.json() as Promise<BudgetCategory>;
}
export async function updateCategory(id: string, patch: Partial<Pick<BudgetCategory, 'title'|'budget'>>) {
  const r = await fetch(`/api/budget/categories/${id}`, {
    method: 'PATCH', headers: {'Content-Type':'application/json'},
    body: JSON.stringify(patch)
  });
  if (!r.ok) throw new Error('카테고리 수정 실패');
  return r.json() as Promise<BudgetCategory>;
}
export async function deleteCategory(id: string) {
  const r = await fetch(`/api/budget/categories/${id}`, { method: 'DELETE' });
  if (!r.ok) throw new Error('카테고리 삭제 실패');
}
