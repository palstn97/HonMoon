import React from 'react';
import { TrendingUp, DollarSign, CheckCircle2 } from 'lucide-react';
import { type ProgressSummary } from '../../types/main';

interface ProgressStripProps {
  progress: ProgressSummary;
  onProgressClick?: () => void;
  onBudgetClick?: () => void;
  onBookingsClick?: () => void;
}

export const ProgressStrip: React.FC<ProgressStripProps> = ({
  progress,
  onProgressClick,
  onBudgetClick,
  onBookingsClick
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getBookingCount = () => {
    const bookings = progress.confirmedBookings;
    return Object.values(bookings).filter(Boolean).length;
  };

  const getBudgetPercentage = () => {
    if (progress.budgetTotal === 0) return 0;
    return Math.round((progress.budgetUsed / progress.budgetTotal) * 100);
  };

  return (
    <section className="bg-white border-b border-gray-100 px-6 py-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 전체 진행률 */}
          <button
            onClick={onProgressClick}
            className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-200 group"
          >
            <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-gray-600 font-medium">전체 진행률</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-gray-900">
                  {progress.overallProgress}%
                </span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                    style={{ width: `${progress.overallProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </button>

          {/* 예산 사용 현황 */}
          <button
            onClick={onBudgetClick}
            className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 transition-all duration-200 group"
          >
            <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-gray-600 font-medium">예산 사용률</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-lg font-bold text-gray-900">
                  {getBudgetPercentage()}%
                </span>
                <div className="text-xs text-gray-500">
                  {formatCurrency(progress.budgetUsed)} / {formatCurrency(progress.budgetTotal)}
                </div>
              </div>
            </div>
          </button>

          {/* 예약 확정 건수 */}
          <button
            onClick={onBookingsClick}
            className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 transition-all duration-200 group"
          >
            <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-gray-600 font-medium">예약 확정</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold text-gray-900">
                  {getBookingCount()}/4
                </span>
                <div className="flex gap-1">
                  {Object.entries(progress.confirmedBookings).map(([key, confirmed]) => (
                    <div
                      key={key}
                      className={`w-2 h-2 rounded-full ${
                        confirmed ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                      title={`${key}: ${confirmed ? '확정' : '미확정'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* 상세 정보 힌트 */}
        <div className="mt-3 text-center">
          <p className="text-xs text-gray-500">
            카드를 클릭하면 상세 정보를 확인할 수 있어요
          </p>
        </div>
      </div>
    </section>
  );
};