// src/components/budget/RecentExpenses.tsx
import React from 'react';
import { useBudgetStore, selectExpenses, selectBudgets, selectLoading } from '../../store/budgetStore';
import type { ExpenseItem, RecentExpensesProps } from '../../types/budget';

// 지출 아이템
interface ExpenseItemProps {
  expense: ExpenseItem;
  onClick?: (expense: ExpenseItem) => void;
}

const ExpenseItemComponent: React.FC<ExpenseItemProps> = ({ expense, onClick }) => {
  const getStatusColor = (status: string) => {
    const statusColors = {
      완료: 'text-green-600 bg-green-50',
      진행중: 'text-blue-600 bg-blue-50',
      취소: 'text-red-600 bg-red-50',
      예정: 'text-yellow-600 bg-yellow-50',
    };
    return statusColors[status as keyof typeof statusColors] || 'text-gray-600 bg-gray-50';
  };

  const getCategoryIcon = (categoryName: string) => {
    const categoryIcons: Record<string, string> = {
      웨딩홀: '💒',
      스튜디오: '📸',
      드레스: '👰',
      메이크업: '💄',
      음식: '🍽️',
      플라워: '💐',
      교통: '🚗',
      기타: '📝',
    };
    return categoryIcons[categoryName] || '📝';
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('ko-KR', {
        month: '2-digit',
        day: '2-digit',
      });
    } catch (error) {
      return '날짜 미상';
    }
  };

  return (
    <div
      className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={() => onClick?.(expense)}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
          <span className="text-lg">
            {expense.icon || getCategoryIcon(expense.categoryName)}
          </span>
        </div>
        <div>
          <h4 className="font-medium text-gray-900">{expense.categoryName}</h4>
          <p className="text-sm text-gray-600">
            {expense.details || '상세 정보 없음'}
          </p>
          {expense.transactionUniqueNo && (
            <p className="text-xs text-gray-400">
              거래번호: {expense.transactionUniqueNo}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-bold text-gray-900">₩{expense.amount.toLocaleString()}</p>
          <p className="text-sm text-gray-500">{formatDate(expense.date)}</p>
        </div>
        <div
          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(expense.status)}`}
        >
          {expense.status}
        </div>
      </div>
    </div>
  );
};

// 최근 지출 목록
const RecentExpenses: React.FC<RecentExpensesProps> = ({
  title = '최근 지출',
  showAddButton = false,
  maxItems = 5,
  onAddExpense,
  onExpenseClick,
  className = '',
}) => {
  // Zustand 스토어에서 상태 가져오기
  const expenses = useBudgetStore(selectExpenses);
  const budgets = useBudgetStore(selectBudgets);
  const loading = useBudgetStore(selectLoading);
  const { actions } = useBudgetStore();

  // 로컬 상태
  const [selectedBudgetId, setSelectedBudgetId] = React.useState<number | null>(null);
  const [isInitialLoad, setIsInitialLoad] = React.useState(true);

  // 표시할 지출 데이터 (최신순 정렬, maxItems 제한)
  const displayExpenses = React.useMemo(() => {
    const sortedExpenses = [...expenses].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    return sortedExpenses.slice(0, maxItems);
  }, [expenses, maxItems]);

  // 총 지출 금액 계산
  const totalAmount = displayExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  // 컴포넌트 마운트 시 첫 번째 예산의 지출 내역 로드
  React.useEffect(() => {
    const loadInitialExpenses = async () => {
      if (budgets.length > 0 && isInitialLoad) {
        try {
          // 가장 최근에 활동이 있는 예산의 지출 내역 로드
          const budgetWithExpenses = budgets.find(budget => budget.spentAmount > 0) || budgets[0];
          await actions.fetchExpenses(budgetWithExpenses.id);
          setSelectedBudgetId(budgetWithExpenses.id);
        } catch (error) {
          console.error('초기 지출 데이터 로드 실패:', error);
        } finally {
          setIsInitialLoad(false);
        }
      }
    };

    loadInitialExpenses();
  }, [budgets, isInitialLoad, actions]);

  // 예산 선택 변경 시 해당 예산의 지출 내역 로드
  const handleBudgetChange = async (budgetId: number) => {
    try {
      setSelectedBudgetId(budgetId);
      await actions.fetchExpenses(budgetId);
    } catch (error) {
      console.error('지출 데이터 로드 실패:', error);
    }
  };

  // 지출 추가 핸들러
  const handleAddExpense = () => {
    if (!selectedBudgetId) {
      alert('먼저 예산을 선택해주세요.');
      return;
    }
    onAddExpense?.();
  };

  // 지출 새로고침
  const handleRefresh = async () => {
    if (selectedBudgetId) {
      try {
        await actions.fetchExpenses(selectedBudgetId);
      } catch (error) {
        console.error('지출 데이터 새로고침 실패:', error);
      }
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-100 ${className}`}>
      {/* 헤더 */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          <div className="flex items-center gap-2">
            {showAddButton && (
              <button
                onClick={handleAddExpense}
                disabled={!selectedBudgetId}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                + 새 지출 추가
              </button>
            )}
            <button
              onClick={handleRefresh}
              disabled={loading || !selectedBudgetId}
              className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors disabled:opacity-50"
              title="새로고침"
            >
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none"
                className={loading ? 'animate-spin' : ''}
              >
                <path 
                  d="M23 4v6h-6M1 20v-6h6m5 2a8 8 0 0 1-7-4 8 8 0 0 1 14-8" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* 예산 선택 드롭다운 */}
        {budgets.length > 0 && (
          <div className="mb-3">
            <select
              value={selectedBudgetId || ''}
              onChange={(e) => handleBudgetChange(Number(e.target.value))}
              className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">예산 선택</option>
              {budgets.map((budget) => (
                <option key={budget.id} value={budget.id}>
                  {budget.icon} {budget.categoryName} (₩{budget.spentAmount.toLocaleString()})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            {selectedBudgetId 
              ? `선택된 예산의 최근 지출 ${displayExpenses.length}건`
              : '예산을 선택하면 지출 내역을 볼 수 있습니다'
            }
          </p>
          <p className="text-sm font-medium text-gray-900">
            합계: ₩{totalAmount.toLocaleString()}
          </p>
        </div>
      </div>

      {/* 지출 목록 */}
      <div className="divide-y divide-gray-100">
        {loading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">지출 내역 로딩 중...</span>
          </div>
        ) : !selectedBudgetId ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-3">💳</div>
            <p className="mb-2">예산을 선택하여 지출 내역을 확인하세요</p>
            {budgets.length === 0 ? (
              <p className="text-sm text-gray-400">먼저 예산을 설정해주세요</p>
            ) : (
              <p className="text-sm text-gray-400">위에서 예산을 선택해주세요</p>
            )}
          </div>
        ) : displayExpenses.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-3">📝</div>
            <p className="mb-2">아직 지출 내역이 없습니다.</p>
            {showAddButton && (
              <button 
                onClick={handleAddExpense} 
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                첫 지출을 추가해보세요
              </button>
            )}
          </div>
        ) : (
          displayExpenses.map((expense) => (
            <ExpenseItemComponent
              key={expense.id}
              expense={expense}
              onClick={onExpenseClick}
            />
          ))
        )}
      </div>

      {/* 더보기 버튼 */}
      {!loading && displayExpenses.length >= maxItems && expenses.length > maxItems && (
        <div className="p-4 border-t border-gray-100 text-center">
          <button 
            onClick={() => {
              // 전체 지출 내역 페이지로 이동하거나 더 많은 데이터 로드
              console.log('더 많은 지출 보기 기능 구현 필요');
            }}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
          >
            + 더 많은 지출 보기 ({expenses.length - displayExpenses.length}건)
          </button>
        </div>
      )}

      {/* 지출 추가 버튼 (하단) */}
      {!loading && selectedBudgetId && displayExpenses.length > 0 && showAddButton && (
        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handleAddExpense}
            className="w-full text-yellow-600 hover:text-yellow-700 font-medium text-sm py-2 transition-colors bg-yellow-50 hover:bg-yellow-100 rounded-lg"
          >
            + 새 지출 추가
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentExpenses;