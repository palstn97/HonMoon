import React, { useState } from 'react';
import {
  Plus,
  ChevronDown,
  Check,
  Camera,
  Shirt,
  Palette,
  Home,
  MoreHorizontal,
} from 'lucide-react';

interface Expense {
  id: number;
  title: string;
  description: string;
  amount: number;
  date: string;
  status: '결제완료' | '대기중' | '취소';
  category: '스튜디오' | '드레스' | '메이크업' | '웨딩홀' | '기타' | null;
}

interface ExpenseListProps {
  expenses?: Expense[];
  onAddExpense?: () => void;
  onCategoryChange?: (expenseId: number, category: string) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses: propExpenses,
  onAddExpense,
  onCategoryChange,
}) => {
  const mockExpenses: Expense[] = [
    { id: 1, title: '웨딩홀 예약', description: '서울 강남 그랜드 웨딩홀', amount: 15000000, date: '2024.01.20', status: '결제완료', category: '웨딩홀' },
    { id: 2, title: '드레스 대여', description: '엘레강스 드레스샵', amount: 2500000, date: '2024.01.18', status: '결제완료', category: '드레스' },
    { id: 3, title: '메이크업 예약', description: '청담 뷰티살롱', amount: 800000, date: '2024.01.15', status: '대기중', category: '메이크업' },
    { id: 4, title: '스튜디오 촬영', description: '스몰 포토 스튜디오', amount: 1800000, date: '2024.01.12', status: '결제완료', category: '스튜디오' },
    { id: 5, title: '플라워 데코', description: '봄봄 플라워샵', amount: 600000, date: '2024.01.10', status: '대기중', category: '기타' },
    { id: 6, title: '피로연 식사', description: '웨딩홀 뷔페 예약', amount: 3500000, date: '2024.01.08', status: '결제완료', category: '기타' },
    { id: 7, title: '예물 구입', description: '청담 보석상', amount: 5000000, date: '2024.01.05', status: '결제완료', category: '기타' },
    { id: 8, title: '청첩장 모임', description: '강남 레스토랑 저녁식사', amount: 420000, date: '2024.01.03', status: '결제완료', category: '기타' },
  ];

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [expandedExpense, setExpandedExpense] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const categories = [
    { id: '스튜디오', name: '스튜디오', icon: Camera, color: 'bg-purple-500' },
    { id: '드레스', name: '드레스', icon: Shirt, color: 'bg-pink-500' },
    { id: '메이크업', name: '메이크업', icon: Palette, color: 'bg-orange-500' },
    { id: '웨딩홀', name: '웨딩홀', icon: Home, color: 'bg-blue-500' },
    { id: '기타', name: '기타', icon: MoreHorizontal, color: 'bg-gray-500' },
  ];

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('ko-KR').format(amount);

  const getStatusColor = (status: string) => {
    switch (status) {
      case '결제완료':
        return 'bg-green-100 text-green-700';
      case '대기중':
        return 'bg-yellow-100 text-yellow-700';
      case '취소':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryStats = () => {
    const categoryTotals = categories.map((category) => {
      const total = expenses
        .filter((expense) => expense.category === category.id)
        .reduce((sum, expense) => sum + expense.amount, 0);
      return { ...category, total };
    });
    return categoryTotals.sort((a, b) => b.total - a.total).slice(0, 4);
  };

  const getIconSize = (total: number, maxTotal: number) => {
    if (total === 0) return 'w-10 h-10';
    const ratio = total / maxTotal;
    if (ratio >= 0.8) return 'w-16 h-16';
    if (ratio >= 0.6) return 'w-14 h-14';
    if (ratio >= 0.4) return 'w-12 h-12';
    return 'w-10 h-10';
  };

  const getContainerSize = (total: number, maxTotal: number) => {
    if (total === 0) return 'w-16 h-16';
    const ratio = total / maxTotal;
    if (ratio >= 0.8) return 'w-32 h-32';
    if (ratio >= 0.6) return 'w-28 h-28';
    if (ratio >= 0.4) return 'w-24 h-24';
    return 'w-20 h-20';
  };

  const randomOffset = () =>
    `${Math.floor(Math.random() * 10) - 5}%`; // -5% ~ +5%
  const applyOffset = (pos: any) => {
    const newPos = { ...pos };
    if (pos.top) newPos.top = `calc(${pos.top} + ${randomOffset()})`;
    if (pos.bottom) newPos.bottom = `calc(${pos.bottom} + ${randomOffset()})`;
    if (pos.left) newPos.left = `calc(${pos.left} + ${randomOffset()})`;
    if (pos.right) newPos.right = `calc(${pos.right} + ${randomOffset()})`;
    return newPos;
  };

  const handleCategorySelect = (expenseId: number, categoryId: string) => {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === expenseId
          ? {
              ...expense,
              category: categoryId as
                | '스튜디오'
                | '드레스'
                | '메이크업'
                | '웨딩홀'
                | '기타',
            }
          : expense,
      ),
    );
    setExpandedExpense(null);
    onCategoryChange?.(expenseId, categoryId);
  };

  const handleToggleExpand = (expenseId: number) => {
    setExpandedExpense(expandedExpense === expenseId ? null : expenseId);
  };

  const handleLoadExpenses = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setExpenses(propExpenses || mockExpenses);
    setIsLoaded(true);
    setIsLoading(false);
  };

  return (
    <div style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}>
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-8 bg-white">
          {isLoaded && (
            <>
              <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-gray-900 mb-1">
                  선택에서
                </h2>
                <p className="text-lg font-bold text-gray-900">가장 많이 쓰신</p>
              </div>

              {/* Category Icons Grid */}
              <div className="flex justify-center mb-8">
                <div className="relative w-64 h-48">
                  {(() => {
                    const categoryStats = getCategoryStats();
                    const maxTotal = Math.max(
                      ...categoryStats.map((cat) => cat.total),
                    );

                    const positions = [
                      { top: '10%', left: '10%' },
                      { top: '10%', right: '10%' },
                      { bottom: '10%', left: '10%' },
                      { bottom: '10%', right: '10%' },
                    ];

                    return categoryStats.map((category, index) => {
                      const IconComponent = category.icon;
                      const containerSize = getContainerSize(
                        category.total,
                        maxTotal,
                      );
                      const iconSize = getIconSize(
                        category.total,
                        maxTotal,
                      );
                      const position = applyOffset(
                        positions[index] || positions[0],
                      );

                      return (
                        <div
                          key={category.id}
                          className={`absolute ${containerSize} rounded-full flex items-center justify-center`}
                          style={{
                            backgroundColor: `${category.color.replace(
                              'bg-',
                              '',
                            )}20`,
                            ...position,
                          }}
                        >
                          <div
                            className={`${iconSize} rounded-full flex items-center justify-center relative`}
                            style={{
                              backgroundColor: category.color.includes('purple')
                                ? '#8b5cf6'
                                : category.color.includes('pink')
                                ? '#ec4899'
                                : category.color.includes('orange')
                                ? '#f97316'
                                : category.color.includes('blue')
                                ? '#3b82f6'
                                : '#6b7280',
                            }}
                          >
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          {!isLoaded ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                지출 내역이 없습니다
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                카드 또는 계좌 연동으로 지출 내역을 불러와보세요
              </p>
              <button
                onClick={handleLoadExpenses}
                disabled={isLoading}
                className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-300 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 mx-auto shadow-sm"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    불러오는 중...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    지출내역 불러오기
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {expenses.map((expense) => (
                <div
                  key={expense.id}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      {(() => {
                        const category = categories.find(
                          (cat) => cat.id === expense.category,
                        );
                        if (!category) {
                          return (
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                              <span className="text-gray-600 font-medium text-sm">
                                {expense.title.charAt(0)}
                              </span>
                            </div>
                          );
                        }
                        const IconComponent = category.icon;
                        return (
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${category.color}`}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>
                        );
                      })()}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-gray-900 text-sm">
                            {expense.title}
                          </h3>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                              expense.status,
                            )}`}
                          >
                            {expense.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-gray-500">
                            {expense.description}
                          </p>
                          <div className="text-right">
                            <p className="font-bold text-gray-900 text-sm">
                              ₩{formatCurrency(expense.amount)}
                            </p>
                            <p className="text-xs text-gray-400">
                              {expense.date}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggleExpand(expense.id)}
                      className="p-1 hover:bg-gray-100 rounded-full transition-colors ml-2"
                    >
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform ${
                          expandedExpense === expense.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {expandedExpense === expense.id && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-sm text-gray-700 mb-3">
                        카테고리 선택:
                      </p>
                      <div className="grid grid-cols-5 gap-2">
                        {categories.map((category) => {
                          const IconComponent = category.icon;
                          const isSelected = expense.category === category.id;
                          return (
                            <button
                              key={category.id}
                              onClick={() =>
                                handleCategorySelect(expense.id, category.id)
                              }
                              className={`p-3 rounded-xl border transition-colors ${
                                isSelected
                                  ? 'border-blue-500 bg-blue-50'
                                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              <div className="flex flex-col items-center gap-1">
                                <div
                                  className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${category.color}`}
                                >
                                  <IconComponent className="w-4 h-4" />
                                </div>
                                <span className="text-xs text-gray-700">
                                  {category.name}
                                </span>
                                {isSelected && (
                                  <Check className="w-3 h-3 text-blue-500" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={onAddExpense}
                className="w-full mt-4 p-4 border-2 border-dashed border-yellow-300 rounded-2xl text-yellow-600 hover:border-yellow-400 hover:bg-yellow-50 transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                새 지출 추가
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseList;
