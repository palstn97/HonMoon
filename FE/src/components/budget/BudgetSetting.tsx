import React from 'react'
import { useBudgetStore, selectBudgetSettings } from '../../store/budgetStore'
import type { CompletedItems } from '../../types/budget'

// Modal Props 인터페이스 정의
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  value: number | CompletedItems
  onSave: (value: number | CompletedItems) => void
  label: string
}

// Modal 컴포넌트 - 타입 정의 추가
const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, value, onSave, label }) => {
  const [inputValue, setInputValue] = React.useState<number | CompletedItems>(value)

  React.useEffect(() => {
    setInputValue(value)
  }, [value])

  const handleSave = () => {
    onSave(inputValue)
    onClose()
  }

  if (!isOpen) return null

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
              />
            </div>
          ) : (
            <input
              type="number"
              value={typeof inputValue === 'number' ? inputValue : 0}
              onChange={(e) => setInputValue(Number(e.target.value) || 0)}
              placeholder="값을 입력하세요"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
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
          >
            저장
          </button>
        </div>
      </div>
    </div>
  )
}

// StatsCard Props 인터페이스 정의
interface StatsCardProps {
  icon: React.ReactNode
  value: number | CompletedItems
  label: string
  bgColor: string
  onEdit: () => void
}

// StatsCard 컴포넌트 - 타입 정의 추가
const StatsCard: React.FC<StatsCardProps> = ({ icon, value, label, bgColor, onEdit }) => {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow min-h-[120px] flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-2xl ${bgColor} flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
        <button
          onClick={onEdit}
          className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
        >
          <svg width="4" height="16" viewBox="0 0 4 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="2" cy="2" r="2" fill="currentColor"/>
            <circle cx="2" cy="8" r="2" fill="currentColor"/>
            <circle cx="2" cy="14" r="2" fill="currentColor"/>
          </svg>
        </button>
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
        </div>
      </div>
    </div>
  )
}

// 모달 상태 타입 정의
interface ModalState {
  isOpen: boolean
  type: string
  title: string
  value: number | CompletedItems
  label: string
}

// 통계 데이터 타입 정의
interface StatData {
  icon: React.ReactNode
  value: number | CompletedItems
  label: string
  bgColor: string
  type: 'totalBudget' | 'marketAmount' | 'yearlyPurchase' | 'completedItems'
}

// 메인 BudgetSetting 컴포넌트 - Zustand 사용으로 변경
const BudgetSetting: React.FC = () => {
  // Zustand에서 상태와 액션 가져오기
  const budgetSettings = useBudgetStore(selectBudgetSettings)
  const updateBudgetSetting = useBudgetStore((state) => state.updateBudgetSetting)

  // 모달 상태 (로컬 상태로 유지) - 타입 정의 적용
  const [modalState, setModalState] = React.useState<ModalState>({
    isOpen: false,
    type: '',
    title: '',
    value: 0,
    label: ''
  })

  const openModal = (
    type: keyof typeof budgetSettings, 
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
    })
  }

  const closeModal = () => {
    setModalState({
      isOpen: false,
      type: '',
      title: '',
      value: 0,
      label: ''
    })
  }

  // Zustand 액션 사용
  const handleSave = (newValue: number | CompletedItems) => {
    if (modalState.type) {
      updateBudgetSetting(modalState.type as keyof typeof budgetSettings, newValue)
    }
  }

  // 통계 데이터 (Zustand의 budgetSettings 사용) - 타입 정의 적용
  const statsData: StatData[] = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="#F59E0B" strokeWidth="2"/>
          <circle cx="12" cy="12" r="3" fill="#F59E0B"/>
        </svg>
      ),
      value: budgetSettings.totalBudget,
      label: "총 예산",
      bgColor: "bg-yellow-100",
      type: "totalBudget"
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      value: budgetSettings.marketAmount,
      label: "사용 금액",
      bgColor: "bg-orange-100",
      type: "marketAmount"
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#10B981" strokeWidth="2"/>
          <path d="M9 9h6v6H9z" fill="#10B981"/>
        </svg>
      ),
      value: budgetSettings.yearlyPurchase,
      label: "남은 예산",
      bgColor: "bg-green-100",
      type: "yearlyPurchase"
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="#3B82F6" strokeWidth="2"/>
          <polyline points="12,6 12,12 16,14" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      value: budgetSettings.completedItems,
      label: "완료된 항목",
      bgColor: "bg-blue-100",
      type: "completedItems"
    }
  ]

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <StatsCard
            key={index}
            icon={stat.icon}
            value={stat.value}
            label={stat.label}
            bgColor={stat.bgColor}
            onEdit={() => openModal(stat.type, stat.label, stat.value, stat.label)}
          />
        ))}
      </div>

      <Modal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        value={modalState.value}
        label={modalState.label}
        onSave={handleSave}
      />
    </>
  )
}

export default BudgetSetting