import { useState } from 'react';
import { TrendingUp, Trash2, Edit3, Check, X, Camera, Shirt, Palette, Home, MoreHorizontal } from 'lucide-react';

const BudgetManager = () => {
  const [budgets, setBudgets] = useState([
    {
      id: 1,
      category: '스튜디오',
      spent: 0,
      total: 0,
    },
    {
      id: 2,
      category: '드레스',
      spent: 0,
      total: 0,
    },
    {
      id: 3,
      category: '메이크업',
      spent: 0,
      total: 0,
    },
    {
      id: 4,
      category: '웨딩홀',
      spent: 0,
      total: 0,
    },
    {
      id: 5,
      category: '기타',
      spent: 0,
      total: 0,
    }
  ]);

  const [editingBudget, setEditingBudget] = useState<number | null>(null);
  const [budgetInput, setBudgetInput] = useState<string>('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount || 0);
  };

  const calculatePercentage = (spent: number, total: number) => {
    if (!total || total === 0) return 0;
    return Math.round((spent / total) * 100);
  };

  const getProgressBarColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-500';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-green-500';
  };

  const handleEditBudget = (budgetId: number, currentTotal: number) => {
    setEditingBudget(budgetId);
    setBudgetInput(currentTotal > 0 ? String(currentTotal) : '');
  };

  const handleSaveBudget = (budgetId: number) => {
    const cleanInput = budgetInput.replace(/,/g, '');
    const amount = parseInt(cleanInput, 10);
    if (amount > 0 && !isNaN(amount)) {
      setBudgets(prev => prev.map(budget => 
        budget.id === budgetId 
          ? { ...budget, total: amount }
          : budget
      ));
    }
    setEditingBudget(null);
    setBudgetInput('');
  };

  const handleCancelEdit = () => {
    setEditingBudget(null);
    setBudgetInput('');
  };

  const formatInputValue = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (numericValue === '') return '';
    return new Intl.NumberFormat('ko-KR').format(parseInt(numericValue, 10));
  };

  // 총계 계산
  const totalBudget = budgets.reduce((sum, budget) => sum + budget.total, 0);
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
  const remainingBudget = totalBudget - totalSpent;

  const getCategoryIcon = (category: string) => {
    const iconClass = "w-8 h-8 rounded-full flex items-center justify-center text-white";
    
    switch(category) {
      case '스튜디오':
        return (
          <div className={`${iconClass} bg-purple-500`}>
            <Camera className="w-4 h-4" />
          </div>
        );
      case '드레스':
        return (
          <div className={`${iconClass} bg-pink-500`}>
            <Shirt className="w-4 h-4" />
          </div>
        );
      case '메이크업':
        return (
          <div className={`${iconClass} bg-orange-500`}>
            <Palette className="w-4 h-4" />
          </div>
        );
      case '웨딩홀':
        return (
          <div className={`${iconClass} bg-blue-500`}>
            <Home className="w-4 h-4" />
          </div>
        );
      case '기타':
        return (
          <div className={`${iconClass} bg-gray-500`}>
            <MoreHorizontal className="w-4 h-4" />
          </div>
        );
      default:
        return (
          <div className={`${iconClass} bg-gray-500`}>
            <MoreHorizontal className="w-4 h-4" />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 px-6 py-6 border-b border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">예산 관리</h1>
                <p className="text-gray-600 text-sm">
                  키워드별로 예산을 설정하고 관리하세요
                </p>
              </div>
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                카테고리 추가
              </button>
            </div>
          </div>

          {/* Budget Items */}
          <div className="p-6">
            <div className="space-y-4">
              {budgets.map((budget) => {
                const percentage = calculatePercentage(budget.spent, budget.total);
                const isEditing = editingBudget === budget.id;
                const hasBudget = budget.total > 0;
                
                return (
                  <div key={budget.id} className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:shadow-sm transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getCategoryIcon(budget.category)}
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{budget.category}</h3>
                          {!hasBudget && !isEditing ? (
                            <button 
                              onClick={() => handleEditBudget(budget.id, budget.total)}
                              className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors"
                            >
                              <Edit3 className="w-3 h-3" />
                              예산 설정하기
                            </button>
                          ) : isEditing ? (
                            <div className="flex items-center gap-2 mt-1">
                              <input
                                type="text"
                                value={budgetInput}
                                onChange={(e) => setBudgetInput(formatInputValue(e.target.value))}
                                placeholder="예산 금액"
                                className="text-sm border border-gray-300 rounded-lg px-3 py-1 w-36 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                autoFocus
                              />
                              <button 
                                onClick={() => handleSaveBudget(budget.id)}
                                className="text-green-600 hover:text-green-800 transition-colors"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={handleCancelEdit}
                                className="text-gray-600 hover:text-gray-800 transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <p className="text-sm text-gray-600">
                              사용 ₩{formatCurrency(budget.spent)} / 예산 ₩{formatCurrency(budget.total)}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {hasBudget && !isEditing && (
                          <>
                            <span className={`text-lg font-bold ${getPercentageColor(percentage)}`}>
                              {percentage}%
                            </span>
                            <button 
                              onClick={() => handleEditBudget(budget.id, budget.total)}
                              className="text-gray-400 hover:text-blue-600 transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <TrendingUp className="w-4 h-4 text-gray-400" />
                        <Trash2 className="w-4 h-4 text-gray-400 cursor-pointer hover:text-red-500 transition-colors" />
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    {hasBudget && !isEditing && (
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${getProgressBarColor(percentage)}`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                      </div>
                    )}
                    
                    {/* No Budget Set Message */}
                    {!hasBudget && !isEditing && (
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="h-2 rounded-full bg-gray-300 w-0"></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="bg-gray-50 px-6 py-6 border-t border-gray-100">
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">총 예산</p>
                <p className="text-xl font-bold text-gray-900">
                  ₩{formatCurrency(totalBudget)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">총 사용</p>
                <p className="text-xl font-bold text-blue-600">
                  ₩{formatCurrency(totalSpent)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">잔여 예산</p>
                <p className={`text-xl font-bold ${remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₩{formatCurrency(remainingBudget)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetManager;