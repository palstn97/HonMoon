// src/pages/budget.tsx
import React, { useState } from 'react';
import { useBudget } from '../hooks/useBudget';
import type { BudgetCategory } from '../types/budget';
import BudgetStateCard from '../components/card/BudgetStateCard';
import BudgetCategoryCard, {
  type BudgetCategoryCardProps,
} from '../components/card/BudgetCategoryCard';

export default function BudgetPage() {
  const { budget, mCreate, mUpdate, mDelete } = useBudget();
  const [showEdit, setShowEdit] = useState<string | null>(null);

  if (budget.isLoading) return <div className="p-8">불러오는 중...</div>;
  if (budget.isError || !budget.data)
    return (
      <div className="p-8 text-red-600">예산 정보를 가져오지 못했어요.</div>
    );

  const ov = budget.data.overview;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">예산 관리</h1>

        {/* 상태 카드 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">예산 현황</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BudgetStateCard
              title="총 예산"
              value={formatWon(ov.totalBudget)}
            />
            <BudgetStateCard
              title="사용 금액"
              value={formatWon(ov.totalUsed)}
            />
            <BudgetStateCard
              title="잔여 예산"
              value={formatWon(ov.totalBudget - ov.totalUsed)}
            />
            <BudgetStateCard
              title="예산 사용률"
              value={`${pct(ov.totalUsed, ov.totalBudget)}%`}
            />
          </div>
        </section>

        {/* 카테고리 */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">카테고리별 예산</h2>
            <button
              className="px-3 py-2 rounded-lg bg-black text-white"
              onClick={() =>
                mCreate.mutate({
                  key: 'other',
                  title: '새 카테고리',
                  budget: 0,
                })
              }
            >
              카테고리 추가
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {budget.data.categories.map((cat: BudgetCategoryCardProps) => (
              <BudgetCategoryCard
                key={cat.id}
                id={cat.id}
                title={cat.title}
                used={cat.used}
                budget={cat.budget}
                onEdit={(id) => setShowEdit(id)}
                onDelete={(id) => mDelete.mutate(id)}
              />
            ))}
          </div>
        </section>

        {/* 간단 편집 모달(예산만) — 필요 시 따로 컴포넌트 분리 */}
        {showEdit && (
          <SimpleBudgetEdit
            category={
              budget.data.categories.find(
                (c: BudgetCategory) => c.id === showEdit, // ✅ 타입 붙여줌
              )!
            }
            onClose={() => setShowEdit(null)}
            onSave={(id, val) => {
              mUpdate.mutate({ id, patch: { budget: val } });
              setShowEdit(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

function pct(used: number, budget: number) {
  return budget > 0 ? Math.min(100, Math.round((used / budget) * 100)) : 0;
}
function formatWon(n: number) {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    maximumFractionDigits: 0,
  }).format(n);
}

// 매우 단순한 예산 편집 모달
function SimpleBudgetEdit({
  category,
  onClose,
  onSave,
}: {
  category: { id: string; title: string; budget: number };
  onClose: () => void;
  onSave: (id: string, val: number) => void;
}) {
  const [val, setVal] = useState(String(category.budget));
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-[360px] space-y-4">
        <h3 className="text-lg font-semibold">{category.title} 예산 수정</h3>
        <input
          className="w-full border rounded-lg px-3 py-2"
          value={val}
          onChange={(e) => setVal(e.target.value.replace(/[^\d]/g, ''))}
        />
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} className="px-3 py-2 rounded-lg border">
            취소
          </button>
          <button
            onClick={() => onSave(category.id, Number(val || 0))}
            className="px-3 py-2 rounded-lg bg-black text-white"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
}
