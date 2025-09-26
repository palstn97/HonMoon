// src/components/budget/BudgetSetting.tsx
import React from 'react';
import { useBudgetStore, selectSettings, selectStats } from '../../store/budgetStore';
import type { CompletedItems } from '../../types/budget';

// Modal Props 인터페이스 정의
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  value: number | CompletedItems;
  onSave: (value: number | CompletedItems) => void;
  label: string;
}

// Modal 컴포넌트
const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, value, onSave, label }) => {
  const [inputValue, setInputValue] = React.useState<number | CompletedItems>(value);

  React.useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleSave = () => {
    onSave(inputValue);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">{title} 수정</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {label}
          </label>
          {label === "완료된 항목" ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                이 값들은 실제 체크리스트 데이터에서 자동으로 계산됩니다.
              </p>
              <div className="flex gap-3">
                <input
                  type="number"
                  value={typeof inputValue === 'object' ? inputValue.completed || 0 : 0}
                  onChange={(e) => setInputValue({
                    ...(typeof inputValue === 'object' ? inputValue : { completed: 0, total: 0 }),
                    completed: Number(e.target.value) || 0
                  })}
                  placeholder="완료된 수"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled
                />
                <span className="flex items-center text-gray-500 font-medium">/</span>
                <input
                  type="number"
                  value={typeof inputValue === 'object' ? inputValue.total || 0 : 0}
                  onChange={(e) => setInputValue({
                    ...(typeof inputValue === 'object' ? inputValue : { completed: 0, total: 0 }),
                    total: Number(e.target.value) || 0
                  })}
                  placeholder="전체 수"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled
                />
              </div>
              <p className="text-xs text-gray-500">
                체크리스트를 완료하면 자동으로 업데이트됩니다.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <input
                type="number"
                value={typeof inputValue === 'number' ? inputValue : 0}
                onChange={(e) => setInputValue(Number(e.target.value) || 0)}
                placeholder="값을 입력하세요"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={label !== "총 예산"}
              />
              {label !== "총 예산" && (
                <p className="text-xs text-gray-500">
                  이 값은 실제 예산 데이터에서 자동으로 계산됩니다.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 font-medium transition-colors"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 text-white bg-blue-600 rounded-lg hover:bg-blue-700 font-medium transition-colors"
            disabled={label !== "총 예산"}
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
};

// StatsCard Props 인터페이스 정의
interface StatsCardProps {
  icon: React.ReactNode;
  value: number | CompletedItems;
  label: string;
  bgColor: string;
  onEdit: () => void;
  isReadOnly?: boolean;
}

// StatsCard 컴포넌트
const StatsCard: React.FC<StatsCardProps> = ({ icon, value, label, bgColor, onEdit, isReadOnly = false }) => {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow min-h-[120px] flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-2xl ${bgColor} flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
        {!isReadOnly && (
          <button
            onClick={onEdit}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
            title="수정"
          >
            <svg width="4" height="16" viewBox="0 0 4 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="2" cy="2" r="2" fill="currentColor"/>
              <circle cx="2" cy="8" r="2" fill="currentColor"/>
              <circle cx="2" cy="14" r="2" fill="currentColor"/>
            </svg>
          </button>
        )}
      </div>
      
      <div className="flex-1 flex flex-col justify-end">
        <div className="text-xl font-bold text-gray-900 mb-1 break-words">
          {typeof value === 'object' ? 
            `${value.completed}/${value.total}` : 
            `₩${Number(value).toLocaleString()}`
          }
        </div>
        <div className="text-xs text-gray-500 font-medium break-words">
          {label}
          {isReadOnly && (
            <span className="block text-xs text-blue-600 mt-1">
              자동 계산
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// 모달 상태 타입 정의
interface ModalState {
  isOpen: boolean;
  type: string;
  title: string;
  value: number | CompletedItems;
  label: string;
}

// 통계 데이터 타입 정의
interface StatData {
  icon: React.ReactNode;
  value: number | CompletedItems;
  label: string;
  bgColor: string;
  type: 'totalBudget' | 'marketAmount' | 'yearlyPurchase' | 'completedItems';
  isReadOnly?: boolean;
}

// 메인 BudgetSetting 컴포넌트
const BudgetSetting: React.FC = () => {
  // Zustand 스토어에서 상태와 액션 가져오기
  const settings = useBudgetStore(selectSettings);
  const stats = useBudgetStore(selectStats);
  const { actions } = useBudgetStore();

  // 모달 상태
  const [modalState, setModalState] = React.useState<ModalState>({
    isOpen: false,
    type: '',
    title: '',
    value: 0,
    label: ''
  });

  const openModal = (
    type: keyof typeof settings, 
    title: string, 
    value: number | CompletedItems, 
    label: string
  ) => {
    setModalState({
      isOpen: true,
      type,
      title,
      value,
      label
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      type: '',
      title: '',
      value: 0,
      label: ''
    });
  };

  const handleSave = (newValue: number | CompletedItems) => {
    if (modalState.type && modalState.type === 'totalBudget') {
      // 총 예산만 수동으로 설정 가능 (실제로는 예산 생성/수정으로 관리)
      actions.updateBudgetSetting(modalState.type as keyof typeof settings, newValue);
    }
  };

  // 통계 데이터 (실제 계산된 값 우선 사용)
  const statsData: StatData[] = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="#F59E0B" strokeWidth="2"/>
          <path d="M12 6v6l4 4" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      value: stats.totalBudget || settings.totalBudget,
      label: "총 예산",
      bgColor: "bg-yellow-100",
      type: "totalBudget",
      isReadOnly: true, // 예산 카테고리에서 관리
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      value: stats.totalSpent || settings.marketAmount,
      label: "사용 금액",
      bgColor: "bg-orange-100",
      type: "marketAmount",
      isReadOnly: true, // 지출 추가 시 자동 계산
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#10B981" strokeWidth="2"/>
          <path d="M9 9h6v6H9z" fill="#10B981"/>
        </svg>
      ),
      value: stats.totalRemaining || settings.yearlyPurchase,
      label: "남은 예산",
      bgColor: "bg-green-100",
      type: "yearlyPurchase",
      isReadOnly: true, // 자동 계산 (총예산 - 사용금액)
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="22,4 12,14.01 9,11.01" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      value: {
        completed: stats.completedCategories || settings.completedItems.completed,
        total: stats.totalCategories || settings.completedItems.total,
      },
      label: "완료된 항목",
      bgColor: "bg-blue-100",
      type: "completedItems",
      isReadOnly: true, // 체크리스트 완료 시 자동 업데이트
    }
  ];

  // 진행률 계산
  const progressPercentage = stats.totalBudget > 0 ? (stats.totalSpent / stats.totalBudget) * 100 : 0;
  const completionPercentage = stats.totalCategories > 0 ? (stats.completedCategories / stats.totalCategories) * 100 : 0;

  return (
    <>
      {/* 진행률 요약 */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 예산 진행률 */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">예산 사용률</h3>
              <span className={`font-bold ${progressPercentage > 80 ? 'text-red-600' : progressPercentage > 60 ? 'text-orange-600' : 'text-green-600'}`}>
                {progressPercentage.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-300 ${
                  progressPercentage > 80 ? 'bg-red-500' : progressPercentage > 60 ? 'bg-orange-500' : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              />
            </div>
          </div>

          {/* 완료 진행률 */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">완료 진행률</h3>
              <span className="font-bold text-blue-600">
                {completionPercentage.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(completionPercentage, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 통계 카드들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <StatsCard
            key={index}
            icon={stat.icon}
            value={stat.value}
            label={stat.label}
            bgColor={stat.bgColor}
            onEdit={() => openModal(stat.type, stat.label, stat.value, stat.label)}
            isReadOnly={stat.isReadOnly}
          />
        ))}
      </div>

      {/* 모달 */}
      <Modal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        value={modalState.value}
        label={modalState.label}
        onSave={handleSave}
      />
    </>
  );
};

export default BudgetSetting;