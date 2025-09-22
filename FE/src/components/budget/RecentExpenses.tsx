import React from 'react';

// DB에서 받아올 지출 데이터 타입 정의
interface ExpenseData {
  id: number;
  category: string;
  description: string;
  amount: number;
  date: string;
  status: '완료' | '진행중' | '취소' | '예정';
  icon?: string;
}

// 지출 아이템 Props 타입
interface ExpenseItemProps {
  expense: ExpenseData;
  onClick?: (expense: ExpenseData) => void;
}

// 메인 컴포넌트 Props 타입
interface RecentExpensesProps {
  expenses?: ExpenseData[];
  title?: string;
  showAddButton?: boolean;
  maxItems?: number;
  onAddExpense?: () => void;
  onExpenseClick?: (expense: ExpenseData) => void;
  className?: string;
}

const ExpenseItem: React.FC<ExpenseItemProps> = ({ expense, onClick }) => {
  const getStatusColor = (status: string) => {
    const statusColors = {
      '완료': 'text-green-600 bg-green-50',
      '진행중': 'text-blue-600 bg-blue-50', 
      '취소': 'text-red-600 bg-red-50',
      '예정': 'text-yellow-600 bg-yellow-50'
    };
    return statusColors[status as keyof typeof statusColors] || 'text-gray-600 bg-gray-50';
  };

  const getCategoryIcon = (category: string) => {
    const categoryIcons = {
      '웨딩홀': '🏛️',
      '드레스': '👗',
      '사진/영상': '📸',
      '플라워': '💐',
      '메이크업': '💄',
      '음식': '🍽️',
      '교통': '🚗',
      '기타': '📝'
    };
    return categoryIcons[category as keyof typeof categoryIcons] || '📝';
  };

  const getCategoryColor = (category: string) => {
    // 모든 카테고리를 노란색 계열로 통일
    return 'bg-yellow-100';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { 
      month: '2-digit', 
      day: '2-digit' 
    });
  };

  return (
    <div 
      className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
        onClick ? 'hover:bg-gray-50' : ''
      }`}
      onClick={() => onClick?.(expense)}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${getCategoryColor(expense.category)} flex items-center justify-center`}>
          <span className="text-lg">
            {expense.icon || getCategoryIcon(expense.category)}
          </span>
        </div>
        <div>
          <h4 className="font-medium text-gray-900">{expense.category}</h4>
          <p className="text-sm text-gray-600">{expense.description}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-bold text-gray-900">₩{expense.amount.toLocaleString()}</p>
          <p className="text-sm text-gray-500">{formatDate(expense.date)}</p>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(expense.status)}`}>
          {expense.status}
        </div>
      </div>
    </div>
  );
};

const RecentExpenses: React.FC<RecentExpensesProps> = ({
  expenses = [],
  title = "최근 지출",
  showAddButton = false,
  maxItems = 5,
  onAddExpense,
  onExpenseClick,
  className = ""
}) => {
  const [loading, setLoading] = React.useState(true);
  const [expenseData, setExpenseData] = React.useState<ExpenseData[]>([]);

  // DB에서 지출 데이터 로드 또는 props로 받은 데이터 사용
  React.useEffect(() => {
    const fetchExpenses = async () => {
      if (expenses.length > 0) {
        // props로 데이터가 전달된 경우
        setExpenseData(expenses.slice(0, maxItems));
        setLoading(false);
      } else {
        // DB에서 데이터 로드
        try {
          // TODO: 실제 API 엔드포인트로 교체
          // const response = await fetch('/api/expenses/recent');
          // const data = await response.json();
          // setExpenseData(data.slice(0, maxItems));
          
          // 임시 데이터 (API 연결 전까지)
          setTimeout(() => {
            const mockData: ExpenseData[] = [
              {
                id: 1,
                category: '웨딩홀',
                description: '그랜드 웨딩홀',
                amount: 15000000,
                date: '2024-01-20',
                status: '완료'
              },
              {
                id: 2,
                category: '드레스',
                description: '웨딩드레스 렌탈드레스',
                amount: 2500000,
                date: '2024-01-18',
                status: '완료'
              },
              {
                id: 3,
                category: '사진/영상',
                description: '스윗 홈스 그라피',
                amount: 1800000,
                date: '2024-01-15',
                status: '진행중'
              },
              {
                id: 4,
                category: '플라워',
                description: '플라워 플라워카',
                amount: 800000,
                date: '2024-01-12',
                status: '완료'
              },
              {
                id: 5,
                category: '메이크업',
                description: '뷰티 샵룸',
                amount: 600000,
                date: '2024-01-10',
                status: '진행중'
              }
            ];
            setExpenseData(mockData.slice(0, maxItems));
            setLoading(false);
          }, 500);
        } catch (error) {
          console.error('지출 데이터 로드 실패:', error);
          setExpenseData([]);
          setLoading(false);
        }
      }
    };

    fetchExpenses();
  }, [expenses, maxItems]);

  const totalAmount = expenseData.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-100 ${className}`}>
      {/* 헤더 */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          {showAddButton && (
            <button
              onClick={onAddExpense}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
            >
              + 새 지출 추가
            </button>
          )}
        </div>
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">최근 결제한 항목들</p>
          <p className="text-sm font-medium text-gray-900">
            전체: ₩{totalAmount.toLocaleString()}
          </p>
        </div>
      </div>

      {/* 지출 목록 */}
      <div className="divide-y divide-gray-100">
        {loading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          </div>
        ) : expenseData.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="mb-2">아직 지출 내역이 없습니다.</p>
            {showAddButton && (
              <button
                onClick={onAddExpense}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                첫 지출을 추가해보세요
              </button>
            )}
          </div>
        ) : (
          expenseData.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onClick={onExpenseClick}
            />
          ))
        )}
      </div>

      {/* 더보기 버튼 (선택사항) */}
      {!loading && expenseData.length >= maxItems && (
        <div className="p-4 border-t border-gray-100 text-center">
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors">
            + 더 많은 지출 보기
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentExpenses;