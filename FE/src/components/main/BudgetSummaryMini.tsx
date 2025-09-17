import React from 'react';
import { DollarSign, TrendingUp, Settings } from 'lucide-react';
import { type BudgetSummary } from '../../types/main';

interface BudgetSummaryMiniProps {
  budgetSummary: BudgetSummary;
  onAdjustBudget: () => void;
  onCategoryClick: (category: string) => void;
}

export const BudgetSummaryMini: React.FC<BudgetSummaryMiniProps> = ({
  budgetSummary,
  onAdjustBudget,
  onCategoryClick
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount);
  };

  const getUsagePercentage = (used: number, budget: number) => {
    if (budget === 0) return 0;
    return Math.min((used / budget) * 100, 100);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'hall':
        return 'bg-purple-500';
      case 'studio':
        return 'bg-blue-500';
      case 'dress':
        return 'bg-pink-500';
      case 'makeup':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'hall':
        return '홀';
      case 'studio':
        return '스튜디오';
      case 'dress':
        return '드레스';
      case 'makeup':
        return '메이크업';
      default:
        return category;
    }
  };

  const getTotalUsagePercentage = () => {
    return getUsagePercentage(budgetSummary.total.used, budgetSummary.total.budget);
  };

  return (
    <section className="bg-white px-6 py-8 border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            예산 요약
          </h2>
          <button
            onClick={onAdjustBudget}
            className="inline-flex items-center gap-2 text-sm text-pink-600 hover:text-pink-700 font-medium"
          >
            <Settings className="w-4 h-4" />
            예산 조정
          </button>
        </div>

        {/* 전체 예산 현황 */}
        <div className="mb-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-pink-600" />
              <span className="font-medium text-gray-900">전체 예산</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900">
                ₩{formatCurrency(budgetSummary.total.used)} / ₩{formatCurrency(budgetSummary.total.budget)}
              </div>
              <div className="text-sm text-gray-600">
                {getTotalUsagePercentage().toFixed(1)}% 사용
              </div>
            </div>
          </div>

          {/* 전체 진행률 바 */}
          <div className="w-full h-3 bg-white rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-500"
              style={{ width: `${getTotalUsagePercentage()}%` }}
            />
          </div>
        </div>

        {/* 카테고리별 사용률 */}
        <div className="space-y-3">
          {Object.entries(budgetSummary.categories).map(([category, data]) => {
            const percentage = getUsagePercentage(data.used, data.budget);
            const isOverBudget = data.used > data.budget;

            return (
              <button
                key={category}
                onClick={() => onCategoryClick(category)}
                className="w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getCategoryColor(category)}`} />
                    <span className="font-medium text-gray-900">
                      {getCategoryName(category)}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${
                      isOverBudget ? 'text-red-600' : 'text-gray-900'
                    }`}>
                      ₩{formatCurrency(data.used)} / ₩{formatCurrency(data.budget)}
                    </div>
                    <div className={`text-xs ${
                      isOverBudget ? 'text-red-500' : 'text-gray-500'
                    }`}>
                      {percentage.toFixed(1)}%
                      {isOverBudget && ' (초과)'}
                    </div>
                  </div>
                </div>

                {/* 카테고리별 진행률 바 */}
                <div className="w-full h-2 bg-white rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isOverBudget
                        ? 'bg-red-500'
                        : getCategoryColor(category)
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* 예산 상태 알림 */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-900">예산 현황</span>
          </div>
          <div className="text-sm text-blue-800">
            {getTotalUsagePercentage() > 80
              ? '예산 사용률이 높습니다. 남은 카테고리 예산을 확인해보세요.'
              : getTotalUsagePercentage() > 50
              ? '예산이 절반 이상 사용되었습니다. 계획적인 지출을 권합니다.'
              : '예산 관리가 잘 되고 있어요! 계속 유지해보세요.'
            }
          </div>
        </div>

        {/* 빈 상태 */}
        {budgetSummary.total.budget === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              예산이 설정되지 않았어요
            </h3>
            <p className="text-gray-600 mb-4">
              웨딩 예산을 설정하고 체계적으로 관리해보세요.
            </p>
            <button
              onClick={onAdjustBudget}
              className="inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
            >
              <Settings className="w-4 h-4" />
              예산 설정하기
            </button>
          </div>
        )}
      </div>
    </section>
  );
};