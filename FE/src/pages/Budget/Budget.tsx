// src/pages/Budget/Budget.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useBudgetStore } from '../../store/budgetStore';
import BudgetSetting from '../../components/budget/BudgetSetting';
import BudgetCategory from '../../components/budget/BudgetCategory';
import RecentExpenses from '../../components/budget/RecentExpenses';
import TodoList from '../../components/budget/TodoList';
import CardBanner from '../../components/budget/CardBanner';

export default function Budget() {
  const navigate = useNavigate();
  const [isInitialized, setIsInitialized] = useState(false);

  // Zustand 스토어에서 상태와 액션 가져오기
  const { loading, actions } = useBudgetStore();

  // 컴포넌트 마운트 시 데이터 초기화
  useEffect(() => {
    const initializeBudgetData = async () => {
      if (!isInitialized) {
        try {
          await actions.initialize(); // 내부에서 coupleId 조회 + 데이터 로딩
          setIsInitialized(true);
        } catch (error) {
          console.error('예산 데이터 초기화 실패:', error);
        }
      }
    };

    initializeBudgetData();
  }, [isInitialized, actions]);

  // 에러 핸들링
  const handleRetry = async () => {
    setIsInitialized(false);
    actions.clearError();
    try {
      await actions.initialize();
      setIsInitialized(true);
    } catch (error) {
      console.error('재시도 실패:', error);
    }
  };

  // 로딩 중일 때
  if (loading.isLoading && !isInitialized) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
              <p className="text-gray-600">예산 데이터를 불러오는 중...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 에러 발생 시
  if (loading.error && !isInitialized) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="text-red-400 text-2xl mb-4">⚠️</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                데이터 로드 실패
              </h3>
              <p className="text-gray-600 mb-4">{loading.error}</p>
              <button
                onClick={handleRetry}
                className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 font-medium transition-colors"
              >
                다시 시도
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 페이지 헤더 */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                예산 설정
              </h1>
              <p className="text-gray-600">예산 항목을 설정하고 관리하세요</p>
            </div>

            {/* 카드 추천 배너 */}
        <     CardBanner onNavigate={() => navigate('/budget/card-recommend')} />

            {/* 새로고침 버튼 */}
            <button
              onClick={handleRetry}
              disabled={loading.isLoading}
              className="bg-white border hover:cursor-pointer border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className={loading.isLoading ? 'animate-spin' : ''}
              >
                <path
                  d="M23 4v6h-6M1 20v-6h6m5 2a8 8 0 0 1-7-4 8 8 0 0 1 14-8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              새로고침
            </button>
          </div>

          {/* 에러 알림 (부분 로딩 실패) */}
          {loading.error && isInitialized && (
            <div className="mt-4 bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-orange-500"
                >
                  <path
                    d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <line
                    x1="12"
                    y1="9"
                    x2="12"
                    y2="13"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <line
                    x1="12"
                    y1="17"
                    x2="12.01"
                    y2="17"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <span className="text-orange-700 text-sm font-medium">
                  일부 데이터를 불러오는데 문제가 있습니다: {loading.error}
                </span>
                <button
                  onClick={() => actions.clearError()}
                  className="text-orange-700 hover:cursor-pointer hover:text-orange-800 ml-auto"
                >
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 예산 통계 섹션 */}
        <div className="mb-12">
          <BudgetSetting />
        </div>

        {/* 예산 카테고리 관리 섹션 */}
        <div className="mb-12">
          <BudgetCategory />
        </div>

        {/* 최근 지출 내역과 할일 목록 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <RecentExpenses
            showAddButton={true}
            maxItems={5}
            onAddExpense={() => {
              // 지출 추가 모달 열기 또는 페이지 이동
              console.log('지출 추가 기능 구현 필요');
            }}
            onExpenseClick={(expense) => {
              // 지출 상세 보기
              console.log('지출 상세:', expense);
            }}
          />
          <TodoList
            showAddButton={true}
            maxItems={8}
            showProgress={true}
            onAddTodo={() => {
              // 할일 추가 기능
              console.log('할일 추가 기능 구현 필요');
            }}
            onTodoClick={(todo) => {
              // 할일 상세 보기
              console.log('할일 상세:', todo);
            }}
            onTodoToggle={(id, isCompleted) => {
              // 할일 완료 상태 변경
              console.log(`할일 ${id} 상태 변경: ${isCompleted}`);
            }}
          />
        </div>


      </div>
    </div>
  );
}
