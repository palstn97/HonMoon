// budgetAmount.tsx
import React from 'react';
import { useBudgetStore } from '../../store/budgetStore';
import { Wallet, CreditCard, PiggyBank } from 'lucide-react';

const BudgetAmount: React.FC = () => {
  const getTotalBudget = useBudgetStore((state) => state.getTotalBudget);
  const getTotalSpent = useBudgetStore((state) => state.getTotalSpent);
  const getRemainingBudget = useBudgetStore((state) => state.getRemainingBudget);

  // 실시간으로 계산된 값들
  const totalBudget = getTotalBudget();
  const totalSpent = getTotalSpent();
  const remainingBudget = getRemainingBudget();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount || 0);
  };

  const budgetCards = [
    {
      title: '총 예산',
      amount: totalBudget,
      color: 'text-gray-900',
      bgColor: 'bg-yellow-50',
      iconBg: 'bg-yellow-100',
      icon: <Wallet className="w-5 h-5 text-yellow-600" />
    },
    {
      title: '총 사용',
      amount: totalSpent,
      color: 'text-blue-600',
      bgColor: 'bg-orange-50',
      iconBg: 'bg-orange-100',
      icon: <CreditCard className="w-5 h-5 text-orange-600" />
    },
    {
      title: '잔여 예산',
      amount: remainingBudget,
      color: remainingBudget >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: 'bg-green-50',
      iconBg: 'bg-green-100',
      icon: <PiggyBank className="w-5 h-5 text-green-600" />
    }
  ];

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {budgetCards.map((card, index) => (
        <div key={index} className={`${card.bgColor} rounded-2xl p-6 border border-gray-100`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`${card.iconBg} rounded-full p-2`}>
              {card.icon}
            </div>
            <div className="text-gray-400">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <div>
            <p className={`text-2xl font-bold ${card.color} mb-1`}>
              ₩{formatCurrency(card.amount)}
            </p>
            <p className="text-sm text-gray-500">
              {card.title}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BudgetAmount;