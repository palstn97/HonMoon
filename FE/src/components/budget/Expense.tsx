import React, { useState } from 'react';
import { Plus, ChevronDown, Check, Camera, Shirt, Palette, Home, MoreHorizontal } from 'lucide-react';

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
  onCategoryChange 
}) => {
  // 목 데이터 (나중에 props로 받을 예정)
  const mockExpenses: Expense[] = [
    {
      id: 1,
      title: '웨딩홀',
      description: '그랜드 웨딩홀',
      amount: 15000000,
      date: '2024.01.20',
      status: '결제완료',
      category: null
    },
    {
      id: 2,
      title: '드레스',
      description: '엘레강스 웨딩드레스',
      amount: 2500000,
      date: '2024.01.18',
      status: '결제완료',
      category: null
    },
    {
      id: 3,
      title: '사진/영상',
      description: '스몰 포토 그래피',
      amount: 1800000,
      date: '2024.01.15',
      status: '대기중',
      category: null
    },
    {
      id: 4,
      title: '플라워',
      description: '봄봄 플라워샵',
      amount: 800000,
      date: '2024.01.12',
      status: '결제완료',
      category: null
    },
    {
      id: 5,
      title: '메이크업',
      description: '뷰티 살롱',
      amount: 600000,
      date: '2024.01.10',
      status: '대기중',
      category: null
    }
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
    { id: '기타', name: '기타', icon: MoreHorizontal, color: 'bg-gray-500' }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case '결제완료':
        return 'bg-green-100 text-green-800';
      case '대기중':
        return 'bg-yellow-100 text-yellow-800';
      case '취소':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (categoryId: string | null) => {
    if (!categoryId) return null;
    const category = categories.find(cat => cat.id === categoryId);
    if (!category) return null;
    
    const IconComponent = category.icon;
    return (
      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${category.color}`}>
        <IconComponent className="w-3 h-3" />
      </div>
    );
  };

  const handleCategorySelect = (expenseId: number, categoryId: string) => {
    setExpenses(prev => prev.map(expense => 
      expense.id === expenseId 
        ? { ...expense, category: categoryId as '스튜디오' | '드레스' | '메이크업' | '웨딩홀' | '기타' }
        : expense
    ));
    setExpandedExpense(null);
    onCategoryChange?.(expenseId, categoryId);
  };

  const handleToggleExpand = (expenseId: number) => {
    setExpandedExpense(expandedExpense === expenseId ? null : expenseId);
  };

  const handleLoadExpenses = async () => {
    setIsLoading(true);
    // API 호출 시뮬레이션 (나중에 실제 API 호출로 대체)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (propExpenses) {
      setExpenses(propExpenses);
    } else {
      setExpenses(mockExpenses);
    }
    setIsLoaded(true);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-6 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">최근 지출 내역</h2>
                <p className="text-gray-600 text-sm">최근 결제한 항목들</p>
              </div>
              {isLoaded && (
                <button 
                  onClick={onAddExpense}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
                >
                  전체보기
                </button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Empty State or Load Button */}
            {!isLoaded ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">지출 내역이 없습니다</h3>
                <p className="text-gray-600 mb-6">카드 또는 계좌 연동으로 지출 내역을 불러와보세요</p>
                <button
                  onClick={handleLoadExpenses}
                  disabled={isLoading}
                  className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-300 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 mx-auto shadow-sm"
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
              <>
                {/* Expense List */}
                <div className="space-y-3">
                  {expenses.map((expense) => (
                    <div key={expense.id} className="border border-gray-200 rounded-xl p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        {/* Left: Icon + Info */}
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                            {getCategoryIcon(expense.category) || (
                              <span className="text-yellow-600 font-medium text-sm">
                                {expense.title.charAt(0)}
                              </span>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium text-gray-900">{expense.title}</h3>
                              {expense.category && (
                                <span className="text-xs text-gray-500">
                                  {expense.category}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{expense.description}</p>
                          </div>
                        </div>

                        {/* Right: Amount + Status + Category Button */}
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="font-bold text-gray-900">₩{formatCurrency(expense.amount)}</p>
                            <p className="text-xs text-gray-500">{expense.date}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(expense.status)}`}>
                            {expense.status}
                          </span>
                          <button
                            onClick={() => handleToggleExpand(expense.id)}
                            className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                          >
                            <ChevronDown 
                              className={`w-4 h-4 text-gray-400 transition-transform ${
                                expandedExpense === expense.id ? 'rotate-180' : ''
                              }`} 
                            />
                          </button>
                        </div>
                      </div>

                      {/* Category Selection Dropdown */}
                      {expandedExpense === expense.id && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <p className="text-sm text-gray-700 mb-3">카테고리 선택:</p>
                          <div className="grid grid-cols-5 gap-2">
                            {categories.map((category) => {
                              const IconComponent = category.icon;
                              const isSelected = expense.category === category.id;
                              
                              return (
                                <button
                                  key={category.id}
                                  onClick={() => handleCategorySelect(expense.id, category.id)}
                                  className={`p-3 rounded-lg border transition-colors ${
                                    isSelected 
                                      ? 'border-blue-500 bg-blue-50' 
                                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                  }`}
                                >
                                  <div className="flex flex-col items-center gap-1">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${category.color}`}>
                                      <IconComponent className="w-4 h-4" />
                                    </div>
                                    <span className="text-xs text-gray-700">{category.name}</span>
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
                </div>

                {/* Add New Expense Button */}
                <button
                  onClick={onAddExpense}
                  className="w-full mt-6 p-4 border-2 border-dashed border-yellow-300 rounded-xl text-yellow-600 hover:border-yellow-400 hover:bg-yellow-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  새 지출 추가
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseList;