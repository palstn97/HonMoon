// src/components/card/BudgetStatCard.tsx
import type { ReactNode } from 'react';

export type BudgetStatCardProps = {
  title: string;
  value: string | number;
  icon?: ReactNode;
  colorClass?: string; // Tailwind 클래스 ex) "text-[var(--color-primary-500)]"
  className?: string;
};

const BudgetStatCard = ({
  title,
  value,
  icon,
  colorClass = 'text-[var(--color-neutral-600)]',
  className = '',
}: BudgetStatCardProps) => {
  return (
    <div
      className={[
        'w-[300px] h-[150px] relative rounded-[24px] bg-white',
        'border border-[var(--color-border)]',
        'shadow-[0_1px_0_rgba(16,24,40,.03),0_1px_2px_rgba(16,24,40,.04)]',
        'flex items-center px-8',
        className,
      ].join(' ')}
    >
      {icon && (
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-[var(--color-neutral-50)] text-[var(--color-neutral-600)]">
          <div className="w-6 h-6">{icon}</div>
        </div>
      )}
      <div className="ml-4">
        <h3 className="text-[18px] leading-7 font-semibold text-[var(--color-neutral-900)]">
          {title}
        </h3>
        <p className={`mt-1 text-2xl font-bold ${colorClass}`}>{value}</p>
      </div>
    </div>
  );
};

export default BudgetStatCard;
