// src/components/card/BudgetCategoryCard.tsx
// 카테고리별 예산 현황 (보기 전용)

export type BudgetCategoryCardProps = {
  id: string;                 // 카테고리 식별자
  title: string;              // 카테고리명
  used: number;               // 사용 금액
  budget: number;             // 총 예산
  percentage: number;         // 사용률 (0~100)
  colorClass?: string;        // 진행 바 색상 (예: "bg-[var(--color-primary-500)]")
  onEdit?: (id: string) => void;    // 수정 클릭
  onDelete?: (id: string) => void;  // 삭제 클릭
  className?: string;         // 카드 추가 클래스
};

const clamp = (v: number) => Math.min(Math.max(v, 0), 100);

const BudgetCategoryCard = ({
  id,
  title,
  used,
  budget,
  percentage,
  colorClass = 'bg-[var(--color-primary-500)]',
  onEdit,
  onDelete,
  className = '',
}: BudgetCategoryCardProps) => {
  const usedWon = new Intl.NumberFormat('ko-KR').format(used);
  const budgetWon = new Intl.NumberFormat('ko-KR').format(budget);
  const pct = clamp(percentage);

  return (
    <div
      className={[
        'w-[300px] h-[150px] relative rounded-[24px] bg-white',
        'border border-[var(--color-border)]',
        'shadow-[0_1px_0_rgba(16,24,40,.03),0_1px_2px_rgba(16,24,40,.04)]',
        'flex flex-col justify-center px-8 select-none',
        className,
      ].join(' ')}
    >
      {/* 헤더 */}
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-[18px] leading-7 font-semibold text-[var(--color-neutral-900)]">
          {title}
        </h3>
        <div className="flex gap-2">
          {onEdit && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(id);
              }}
              className="text-sm hover:underline text-[var(--color-primary-500)]"
              aria-label={`${title} 예산 수정`}
              type="button"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(id);
              }}
              className="text-sm hover:underline text-red-500"
              aria-label={`${title} 예산 삭제`}
              type="button"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {/* 금액 요약 */}
      <p className="text-sm text-[var(--color-neutral-600)]">
        사용:{' '}
        <span className="font-bold text-[var(--color-neutral-900)]">
          ₩{usedWon}
        </span>{' '}
        / 예산:{' '}
        <span className="font-bold text-[var(--color-neutral-900)]">
          ₩{budgetWon}
        </span>
      </p>

      {/* 진행 바 */}
      <div className="w-full h-4 rounded-full mt-4 bg-[var(--color-neutral-50)] border border-[var(--color-border)]">
        <div
          role="progressbar"
          aria-label={`${title} 예산 사용률`}
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          className={['h-4 rounded-full transition-[width] duration-500', colorClass].join(' ')}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export default BudgetCategoryCard;
