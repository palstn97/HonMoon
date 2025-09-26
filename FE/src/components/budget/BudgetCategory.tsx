// src/components/budget/BudgetCategory.tsx
import React from 'react';
import { 
  useBudgetStore, 
  selectBudgets, 
  selectCategoryOptions, 
  selectLoading, 
  selectError 
} from '../../store/budgetStore';
import BudgetCategoryItem from './BudgetCategoryItem';
import BudgetCategoryModal from './BudgetCategoryModal';
import type { 
  BudgetCategoryFormData, 
  BudgetListItem,
  BudgetCreateFormData,
  CategoryOption,
  Importance 
} from '../../types/budget';

const BudgetCategory: React.FC = () => {
  // Zustand 상태와 액션들
  const budgets = useBudgetStore(selectBudgets);
  const categoryOptions = useBudgetStore(selectCategoryOptions);
  const loading = useBudgetStore(selectLoading);
  const error = useBudgetStore(selectError);
  const { actions } = useBudgetStore();

  // 모달 상태 관리
  const [modalState, setModalState] = React.useState({
    isOpen: false,
    type: 'add' as 'add' | 'edit',
    editingId: null as number | null,
    initialData: null as BudgetCategoryFormData | null,
  });

  // 새 예산 추가용 상태
  const [selectedCategoryId, setSelectedCategoryId] = React.useState<number>(0);
  const [selectedImportance, setSelectedImportance] = React.useState<Importance>('IMPORTANT');

  // 사용 가능한 카테고리 옵션 (아직 예산이 설정되지 않은 체크리스트 항목들)
  const availableCategoryOptions = React.useMemo(() => {
    return categoryOptions.filter(option => 
      !budgets.some(budget => budget.checklistId === option.id)
    );
  }, [categoryOptions, budgets]);

  // 기본 선택 카테고리 설정
  React.useEffect(() => {
    if (availableCategoryOptions.length > 0 && selectedCategoryId === 0) {
      setSelectedCategoryId(availableCategoryOptions[0].id);
      setSelectedImportance(availableCategoryOptions[0].importance);
    }
  }, [availableCategoryOptions, selectedCategoryId]);

  // 모달 열기/닫기 핸들러들
  const openAddModal = () => {
    if (availableCategoryOptions.length === 0) {
      alert('추가할 수 있는 카테고리가 없습니다. 모든 체크리스트 항목에 대해 예산이 이미 설정되었습니다.');
      return;
    }

    setModalState({ 
      isOpen: true, 
      type: 'add', 
      editingId: null, 
      initialData: null 
    });
    
    // 첫 번째 사용 가능한 옵션으로 초기화
    if (availableCategoryOptions.length > 0) {
      setSelectedCategoryId(availableCategoryOptions[0].id);
      setSelectedImportance(availableCategoryOptions[0].importance);
    }
  };

  const openEditModal = (budget: BudgetListItem) => {
    setModalState({
      isOpen: true,
      type: 'edit',
      editingId: budget.id,
      initialData: {
        title: budget.categoryName,
        used: budget.spentAmount,
        total: budget.total,
        color: budget.color,
      },
    });
  };

  const closeModal = () => {
    setModalState({ 
      isOpen: false, 
      type: 'add', 
      editingId: null, 
      initialData: null 
    });
  };

  // 저장 핸들러
  const handleSave = async (formData: BudgetCategoryFormData) => {
    try {
      if (modalState.type === 'add') {
        // 새 예산 추가
        const selectedOption = availableCategoryOptions.find(opt => opt.id === selectedCategoryId);
        if (!selectedOption) {
          throw new Error('선택된 카테고리를 찾을 수 없습니다.');
        }

        const createData: BudgetCreateFormData = {
          checklistId: selectedCategoryId,
          categoryName: selectedOption.name,
          total: formData.total,
          importance: selectedImportance,
        };

        await actions.createBudget(createData);
      } else if (modalState.editingId !== null) {
        // 기존 예산 수정
        const existingBudget = budgets.find(b => b.id === modalState.editingId);
        if (!existingBudget) {
          throw new Error('수정할 예산을 찾을 수 없습니다.');
        }

        const updateData: Partial<BudgetCreateFormData> = {
          checklistId: existingBudget.checklistId,
          categoryName: formData.title,
          total: formData.total,
          importance: existingBudget.importance,
        };

        await actions.updateBudget(modalState.editingId, updateData);
      }
      closeModal();
    } catch (error: any) {
      console.error('저장 중 오류 발생:', error);
      alert(error.message || '저장 중 오류가 발생했습니다.');
    }
  };

  // 삭제 핸들러
  const handleDelete = async (id: number) => {
    const budget = budgets.find(b => b.id === id);
    if (!budget) return;

    if (window.confirm(`'${budget.categoryName}' 예산을 삭제하시겠습니까?`)) {
      try {
        await actions.deleteBudget(id);
      } catch (error: any) {
        console.error('삭제 중 오류 발생:', error);
        alert(error.message || '삭제 중 오류가 발생했습니다.');
      }
    }
  };

  // 퍼센트 계산 유틸리티
  const calculatePercentage = (used: number, total: number): number => {
    return total > 0 ? Math.round((used / total) * 100) : 0;
  };

  // 에러 상태
  if (error && !loading && budgets.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="text-red-400 text-lg mb-2">⚠️</div>
              <p className="text-red-600 mb-4">데이터를 불러오는데 실패했습니다.</p>
              <p className="text-gray-500 text-sm mb-4">{error}</p>
              <button
                onClick={() => actions.initialize(1)} // 실제로는 coupleId 전달
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 font-medium transition-colors"
              >
                다시 시도
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 로딩 상태
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500"></div>
            <span className="ml-3 text-gray-600">로딩 중...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          {/* 헤더 */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">예산 관리</h2>
              <p className="text-gray-600">체크리스트 항목별 예산을 설정하고 관리하세요</p>
              {error && budgets.length > 0 && (
                <p className="text-orange-600 text-sm mt-1">
                  ⚠️ {error} (기존 데이터를 표시 중입니다)
                </p>
              )}
              {categoryOptions.length > 0 && (
                <p className="text-sm text-blue-600 mt-1">
                  총 {categoryOptions.length}개 카테고리 중 {budgets.length}개 예산 설정됨
                </p>
              )}
            </div>
            <button
              onClick={openAddModal}
              disabled={loading || availableCategoryOptions.length === 0}
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title={availableCategoryOptions.length === 0 ? '추가할 수 있는 카테고리가 없습니다' : '예산 추가'}
            >
              예산 추가
            </button>
          </div>

          {/* 카테고리 목록 또는 빈 상태 */}
          {budgets.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-2">📊</div>
              {categoryOptions.length === 0 ? (
                <>
                  <p className="text-gray-500 mb-4">체크리스트 데이터를 불러오는 중...</p>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-500 mx-auto"></div>
                </>
              ) : (
                <>
                  <p className="text-gray-500 mb-4">아직 설정된 예산이 없습니다.</p>
                  <p className="text-gray-400 text-sm mb-4">
                    회원가입 시 선택한 {categoryOptions.length}개의 카테고리에 대해 예산을 설정할 수 있습니다.
                  </p>
                  <button 
                    onClick={openAddModal} 
                    disabled={loading || availableCategoryOptions.length === 0}
                    className="text-yellow-600 hover:text-yellow-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    첫 번째 예산 설정하기
                  </button>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {budgets.map((budget) => (
                <BudgetCategoryItem
                  key={budget.id}
                  icon={budget.icon}
                  title={budget.categoryName}
                  used={budget.spentAmount}
                  total={budget.total}
                  percentage={calculatePercentage(budget.spentAmount, budget.total)}
                  color={budget.color}
                  onEdit={() => openEditModal(budget)}
                  onDelete={() => handleDelete(budget.id)}
                />
              ))}
              
              {/* 아직 설정되지 않은 카테고리 알림 */}
              {availableCategoryOptions.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-700 font-medium">
                        예산 설정이 필요한 카테고리가 {availableCategoryOptions.length}개 더 있습니다
                      </p>
                      <p className="text-blue-600 text-sm mt-1">
                        {availableCategoryOptions.map(opt => opt.name).join(', ')}
                      </p>
                    </div>
                    <button
                      onClick={openAddModal}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                    >
                      설정하기
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 추가 모달 */}
      {modalState.isOpen && modalState.type === 'add' && (
        <BudgetCategoryAddModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          onSave={handleSave}
          categoryOptions={availableCategoryOptions}
          selectedCategoryId={selectedCategoryId}
          setSelectedCategoryId={setSelectedCategoryId}
          selectedImportance={selectedImportance}
          setSelectedImportance={setSelectedImportance}
        />
      )}

      {/* 수정 모달 */}
      {modalState.isOpen && modalState.type === 'edit' && (
        <BudgetCategoryModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          title="예산 수정"
          onSave={handleSave}
          initialData={modalState.initialData}
        />
      )}
    </>
  );
};

// 새 예산 추가용 모달 컴포넌트
interface BudgetCategoryAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (formData: BudgetCategoryFormData) => void;
  categoryOptions: CategoryOption[];
  selectedCategoryId: number;
  setSelectedCategoryId: (id: number) => void;
  selectedImportance: Importance;
  setSelectedImportance: (importance: Importance) => void;
}

const BudgetCategoryAddModal: React.FC<BudgetCategoryAddModalProps> = ({
  isOpen,
  onClose,
  onSave,
  categoryOptions,
  selectedCategoryId,
  setSelectedCategoryId,
  selectedImportance,
  setSelectedImportance,
}) => {
  const [totalBudget, setTotalBudget] = React.useState<number>(0);

  const importanceOptions = [
    { value: 'REQUIRED' as const, label: '필수', color: 'red', description: '반드시 필요한 항목' },
    { value: 'IMPORTANT' as const, label: '중요', color: 'yellow', description: '중요하지만 선택적' },
    { value: 'OPTIONAL' as const, label: '선택', color: 'green', description: '있으면 좋은 항목' },
  ];

  // 선택된 카테고리가 변경되면 해당 카테고리의 중요도로 자동 설정
  React.useEffect(() => {
    const selectedCategory = categoryOptions.find(cat => cat.id === selectedCategoryId);
    if (selectedCategory) {
      setSelectedImportance(selectedCategory.importance);
    }
  }, [selectedCategoryId, categoryOptions, setSelectedImportance]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (totalBudget <= 0) {
      alert('예산 금액을 입력해주세요.');
      return;
    }

    const selectedCategory = categoryOptions.find(cat => cat.id === selectedCategoryId);
    
    onSave({
      title: selectedCategory?.name || '카테고리',
      used: 0,
      total: totalBudget,
      color: importanceOptions.find(opt => opt.value === selectedImportance)?.color as 'red' | 'yellow' | 'green' || 'yellow',
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 className="text-lg font-semibold mb-6">예산 설정</h3>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 카테고리 선택 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              카테고리 선택
            </label>
            {categoryOptions.length === 0 ? (
              <div className="text-gray-500 text-center py-4">
                설정 가능한 카테고리가 없습니다.
              </div>
            ) : (
              <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                required
              >
                {categoryOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.icon} {option.name} ({importanceOptions.find(imp => imp.value === option.importance)?.label})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* 중요도 표시 (읽기 전용) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              중요도 (체크리스트에서 설정됨)
            </label>
            <div className="flex gap-2">
              {importanceOptions.map((option) => (
                <div
                  key={option.value}
                  className={`flex-1 p-3 rounded-lg border-2 text-center ${
                    selectedImportance === option.value
                      ? `border-${option.color}-500 bg-${option.color}-50`
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{option.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 예산 금액 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              예산 금액
            </label>
            <input
              type="number"
              value={totalBudget}
              onChange={(e) => setTotalBudget(Number(e.target.value))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              placeholder="예산을 입력하세요"
              min="0"
              step="10000"
              required
            />
            <p className="text-sm text-gray-500 mt-2">
              {totalBudget > 0 && `₩${totalBudget.toLocaleString()}`}
            </p>
          </div>

          {/* 버튼 */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={categoryOptions.length === 0 || totalBudget <= 0}
              className="flex-1 px-4 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              추가
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BudgetCategory;