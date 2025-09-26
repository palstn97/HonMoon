// src/components/budget/TodoList.tsx

import React from 'react';

// DB에서 받아올 할일 데이터 타입 정의
interface TodoData {
  id: number;
  title: string;
  dueDate: string;
  status: '완료' | '진행중' | '예정' | '지연';
  isCompleted: boolean;
  category?: string;
  priority?: 'high' | 'medium' | 'low';
}

// 할일 아이템 Props 타입
interface TodoItemProps {
  todo: TodoData;
  onToggle: (id: number) => void;
  onClick?: (todo: TodoData) => void;
}

// 메인 컴포넌트 Props 타입
interface TodoListProps {
  todos?: TodoData[];
  title?: string;
  subtitle?: string;
  showAddButton?: boolean;
  maxItems?: number;
  onAddTodo?: () => void;
  onTodoClick?: (todo: TodoData) => void;
  onTodoToggle?: (id: number, isCompleted: boolean) => void;
  className?: string;
  showProgress?: boolean;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onClick }) => {
  const getStatusColor = (status: string) => {
    const statusColors = {
      완료: 'text-green-600 bg-green-50',
      진행중: 'text-blue-600 bg-blue-50',
      예정: 'text-gray-600 bg-gray-50',
      지연: 'text-red-600 bg-red-50',
    };
    return (
      statusColors[status as keyof typeof statusColors] ||
      'text-gray-600 bg-gray-50'
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      month: '2-digit',
      day: '2-digit',
    });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation(); // 부모 클릭 이벤트 방지
    onToggle(todo.id);
  };

  return (
    <div
      className={`flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors ${
        todo.isCompleted ? 'opacity-60' : ''
      } ${onClick ? 'cursor-pointer' : ''}`}
      onClick={() => onClick?.(todo)}
    >
      <div className="flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={handleCheckboxChange}
          className="w-5 h-5 rounded border-2 border-gray-300 text-green-600 focus:ring-2 focus:ring-green-500 focus:ring-offset-0 transition-colors cursor-pointer"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4
          className={`font-medium ${
            todo.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'
          }`}
        >
          {todo.title}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-sm text-gray-500">{formatDate(todo.dueDate)}</p>
          <div
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
              todo.status,
            )}`}
          >
            {todo.status}
          </div>
        </div>
      </div>
    </div>
  );
};

const TodoList: React.FC<TodoListProps> = ({
  todos = [],
  title = '예정된 할 일',
  subtitle = '다가오는 할 일들',
  showAddButton = false,
  maxItems = 10,
  onAddTodo,
  onTodoClick,
  onTodoToggle,
  className = '',
  showProgress = true,
}) => {
  const [loading, setLoading] = React.useState(true);
  const [todoData, setTodoData] = React.useState<TodoData[]>([]);

  // DB에서 할일 데이터 로드 또는 props로 받은 데이터 사용
  React.useEffect(() => {
    const fetchTodos = async () => {
      if (todos.length > 0) {
        // props로 데이터가 전달된 경우 - 기존 상태와 병합
        if (todoData.length === 0) {
          setTodoData(todos.slice(0, maxItems));
        }
        setLoading(false);
      } else {
        // DB에서 데이터 로드 - 한 번만 실행
        if (todoData.length === 0) {
          try {
            // TODO: 실제 API 엔드포인트로 교체
            // const response = await fetch('/api/todos');
            // const data = await response.json();
            // setTodoData(data.slice(0, maxItems));

            // 임시 데이터 (API 연결 전까지)
            setTimeout(() => {
              const mockData: TodoData[] = [
                {
                  id: 1,
                  title: '웨딩드레스 시착 예약',
                  dueDate: '2024-01-25',
                  status: '예정',
                  isCompleted: false,
                },
                {
                  id: 2,
                  title: '웨딩 당일 스케줄 확인',
                  dueDate: '2024-01-27',
                  status: '진행중',
                  isCompleted: false,
                },
                {
                  id: 3,
                  title: '웨딩카 예약 확정',
                  dueDate: '2024-01-30',
                  status: '예정',
                  isCompleted: false,
                },
                {
                  id: 4,
                  title: '허니문 항공편 예약',
                  dueDate: '2024-02-01',
                  status: '예정',
                  isCompleted: false,
                },
                {
                  id: 5,
                  title: '웨딩홀 세팅',
                  dueDate: '2024-02-03',
                  status: '완료',
                  isCompleted: true,
                },
              ];
              setTodoData(mockData.slice(0, maxItems));
              setLoading(false);
            }, 500);
          } catch (error) {
            console.error('할일 데이터 로드 실패:', error);
            setTodoData([]);
            setLoading(false);
          }
        }
      }
    };

    fetchTodos();
  }, [maxItems]); // todos와 todoData.length 의존성 제거

  const handleTodoToggle = async (id: number) => {
    // 먼저 로컬 상태 업데이트
    const updatedTodos = todoData.map((todo) => {
      if (todo.id === id) {
        const newCompleted = !todo.isCompleted;
        return {
          ...todo,
          isCompleted: newCompleted,
          status: newCompleted ? ('완료' as const) : ('예정' as const),
        };
      }
      return todo;
    });

    setTodoData(updatedTodos);

    // 부모 컴포넌트에 변경 사항 알림
    const toggledTodo = updatedTodos.find((todo) => todo.id === id);
    if (toggledTodo && onTodoToggle) {
      onTodoToggle(id, toggledTodo.isCompleted);
    }

    try {
      // TODO: 실제 API 엔드포인트로 교체
      // await fetch(`/api/todos/${id}`, {
      //   method: 'PATCH',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ isCompleted: toggledTodo?.isCompleted })
      // });

      console.log(`할일 ${id} 상태 변경됨:`, toggledTodo?.isCompleted);
    } catch (error) {
      console.error('할일 상태 업데이트 실패:', error);
      // 실패 시 이전 상태로 롤백
      setTodoData(todoData);
    }
  };

  const completedCount = todoData.filter((todo) => todo.isCompleted).length;
  const totalCount = todoData.length;
  const progressPercentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-100 ${className}`}
    >
      {/* 헤더 */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <h2 className=" text-lg font-bold text-gray-900">{title}</h2>
          {showAddButton && (
            <button
              onClick={onAddTodo}
              className=" text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
            >
              + 새 할일 추가
            </button>
          )}
        </div>
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">{subtitle}</p>
          {showProgress && (
            <p className="text-sm font-medium text-gray-900">
              {completedCount}/{totalCount} 완료 ({progressPercentage}%)
            </p>
          )}
        </div>

        {/* 진행률 바 */}
        {showProgress && totalCount > 0 && (
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        )}
      </div>

      {/* 할일 목록 */}
      <div className="divide-y divide-gray-100">
        {loading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          </div>
        ) : todoData.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="mb-2">등록된 할일이 없습니다.</p>
            {showAddButton && (
              <button
                onClick={onAddTodo}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                첫 할일을 추가해보세요
              </button>
            )}
          </div>
        ) : (
          todoData.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleTodoToggle}
              onClick={onTodoClick}
            />
          ))
        )}
      </div>

      {/* 할일 추가 버튼 (하단) */}
      {!loading && todoData.length > 0 && (
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={onAddTodo}
            className="w-full text-yellow-600 hover:text-yellow-700 font-medium text-sm py-2 transition-colors bg-yellow-50 hover:bg-yellow-100 rounded-lg"
          >
            + 새 할일 추가
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoList;
