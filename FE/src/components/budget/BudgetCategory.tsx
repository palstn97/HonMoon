import React from 'react'
import { useBudgetStore, selectCategories, selectLoading, selectError } from '../../store/budgetStore'
import BudgetCategoryItem from './BudgetCategoryItem'
import BudgetCategoryModal from './BudgetCategoryModal'
import type { BudgetCategoryFormData, BudgetCategory as BudgetCategoryType } from '../../types/budget'

const BudgetCategory: React.FC = () => {
  // Zustand 상태와 액션들
  const categories = useBudgetStore(selectCategories)
  const loading = useBudgetStore(selectLoading)
  const error = useBudgetStore(selectError)
  const { fetchCategories, addCategory, updateCategory, deleteCategory } = useBudgetStore()

  // 컴포넌트 마운트 시 데이터 로드
  React.useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  // 모달 상태 관리
  const [modalState, setModalState] = React.useState({
    isOpen: false,
    type: 'add' as 'add' | 'edit',
    editingId: null as number | null,
    initialData: null as BudgetCategoryFormData | null,
  })

  // 카테고리 선택 상태 (추가 모달에서 사용)
  const [selectedCategoryId, setSelectedCategoryId] = React.useState<number>(1)
  const [selectedImportance, setSelectedImportance] = React.useState<'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'>('IMPORTANT')

  // 모달 열기/닫기 핸들러들
  const openAddModal = () => {
    setModalState({ 
      isOpen: true, 
      type: 'add', 
      editingId: null, 
      initialData: null 
    })
    // 기본값 초기화
    setSelectedCategoryId(1)
    setSelectedImportance('IMPORTANT')
  }

  const openEditModal = (category: BudgetCategoryType) => {
    setModalState({
      isOpen: true,
      type: 'edit',
      editingId: category.id,
      initialData: {
        title: category.title,
        used: category.used,
        total: category.total,
        color: category.color,
      },
    })
  }

  const closeModal = () => {
    setModalState({ 
      isOpen: false, 
      type: 'add', 
      editingId: null, 
      initialData: null 
    })
  }

  // 저장 핸들러 - API 타입에 맞게 수정
  const handleSave = async (formData: BudgetCategoryFormData) => {
    try {
      if (modalState.type === 'add') {
        // 새 카테고리 추가 - API 파라미터에 맞게 변환
        await addCategory({
          categoryId: selectedCategoryId,
          importance: selectedImportance,
          totalBudget: formData.total,
        })
      } else if (modalState.editingId !== null) {
        // 기존 카테고리 수정 - API 파라미터에 맞게 변환
        await updateCategory(modalState.editingId, {
          title: formData.title,
          used: formData.used,
          total: formData.total,
          color: formData.color,
        })
      }
      closeModal()
    } catch (error) {
      console.error('저장 중 오류 발생:', error)
      // 에러는 store에서 관리되므로 여기서는 로그만 출력
    }
  }

  // 삭제 핸들러
  const handleDelete = async (id: number) => {
    if (window.confirm('이 카테고리를 삭제하시겠습니까?')) {
      try {
        await deleteCategory(id)
      } catch (error) {
        console.error('삭제 중 오류 발생:', error)
        // 에러는 store에서 관리되므로 여기서는 로그만 출력
      }
    }
  }

  // 퍼센트 계산 유틸리티
  const calculatePercentage = (used: number, total: number): number => {
    return total > 0 ? Math.round((used / total) * 100) : 0
  }

  // 에러 상태
  if (error && !loading && categories.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="text-red-400 text-lg mb-2">⚠️</div>
              <p className="text-red-600 mb-4">데이터를 불러오는데 실패했습니다.</p>
              <p className="text-gray-500 text-sm mb-4">{error}</p>
              <button
                onClick={() => fetchCategories()}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 font-medium transition-colors"
              >
                다시 시도
              </button>
            </div>
          </div>
        </div>
      </div>
    )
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
    )
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          {/* 헤더 */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">예산 관리</h2>
              <p className="text-gray-600">카테고리별 예산을 설정하고 관리하세요</p>
              {error && categories.length > 0 && (
                <p className="text-orange-600 text-sm mt-1">
                  ⚠️ {error} (백업 데이터를 사용 중입니다)
                </p>
              )}
            </div>
            <button
              onClick={openAddModal}
              disabled={loading}
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              카테고리 추가
            </button>
          </div>

          {/* 카테고리 목록 또는 빈 상태 */}
          {categories.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-2">📊</div>
              <p className="text-gray-500 mb-4">아직 등록된 카테고리가 없습니다.</p>
              <button 
                onClick={openAddModal} 
                disabled={loading}
                className="text-yellow-600 hover:text-yellow-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                첫 번째 카테고리 추가하기
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {categories.map((category) => (
                <BudgetCategoryItem
                  key={category.id}
                  icon={category.icon}
                  title={category.title}
                  used={category.used}
                  total={category.total}
                  percentage={calculatePercentage(category.used, category.total)}
                  color={category.color}
                  onEdit={() => openEditModal(category)}
                  onDelete={() => handleDelete(category.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 추가 모달 - API 파라미터 지원 */}
      {modalState.isOpen && modalState.type === 'add' && (
        <BudgetCategoryAddModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          onSave={handleSave}
          selectedCategoryId={selectedCategoryId}
          setSelectedCategoryId={setSelectedCategoryId}
          selectedImportance={selectedImportance}
          setSelectedImportance={setSelectedImportance}
        />
      )}

      {/* 수정 모달 - 기존 방식 */}
      {modalState.isOpen && modalState.type === 'edit' && (
        <BudgetCategoryModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          title="카테고리 수정"
          onSave={handleSave}
          initialData={modalState.initialData}
        />
      )}
    </>
  )
}

// 새 카테고리 추가용 모달 컴포넌트
interface BudgetCategoryAddModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (formData: BudgetCategoryFormData) => void
  selectedCategoryId: number
  setSelectedCategoryId: (id: number) => void
  selectedImportance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL'
  setSelectedImportance: (importance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL') => void
}

const BudgetCategoryAddModal: React.FC<BudgetCategoryAddModalProps> = ({
  isOpen,
  onClose,
  onSave,
  selectedCategoryId,
  setSelectedCategoryId,
  selectedImportance,
  setSelectedImportance,
}) => {
  const [totalBudget, setTotalBudget] = React.useState<number>(0)

  // 카테고리 옵션
  const categoryOptions = [
    { id: 1, name: '웨딩홀', icon: '💒' },
    { id: 2, name: '스튜디오', icon: '📸' },
    { id: 3, name: '드레스', icon: '👰' },
    { id: 4, name: '메이크업', icon: '💄' },
    { id: 5, name: '음식', icon: '🍽️' },
    { id: 6, name: '기타', icon: '🎁' },
  ]

  const importanceOptions = [
    { value: 'REQUIRED' as const, label: '필수', color: 'red' },
    { value: 'IMPORTANT' as const, label: '중요', color: 'yellow' },
    { value: 'OPTIONAL' as const, label: '선택', color: 'green' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const selectedCategory = categoryOptions.find(cat => cat.id === selectedCategoryId)
    
    onSave({
      title: selectedCategory?.name || '카테고리',
      used: 0,
      total: totalBudget,
      color: importanceOptions.find(opt => opt.value === selectedImportance)?.color as 'red' | 'yellow' | 'green' || 'yellow',
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 className="text-lg font-semibold mb-4">카테고리 추가</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 카테고리 선택 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              카테고리 유형
            </label>
            <select
              value={selectedCategoryId}
              onChange={(e) => setSelectedCategoryId(Number(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            >
              {categoryOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.icon} {option.name}
                </option>
              ))}
            </select>
          </div>

          {/* 중요도 선택 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              중요도
            </label>
            <div className="flex gap-2">
              {importanceOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSelectedImportance(option.value)}
                  className={`flex-1 p-2 rounded-lg border-2 transition-colors ${
                    selectedImportance === option.value
                      ? `border-${option.color}-500 bg-${option.color}-50`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* 총 예산 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              총 예산
            </label>
            <input
              type="number"
              value={totalBudget}
              onChange={(e) => setTotalBudget(Number(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              placeholder="예산을 입력하세요"
              min="0"
              required
            />
          </div>

          {/* 버튼 */}
          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              취소
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
            >
              추가
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BudgetCategory