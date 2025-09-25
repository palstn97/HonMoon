// import React from 'react'
// import { useBudgetStore, selectCategories, selectLoading } from '../../store/budgetStore'
// import BudgetCategoryItem from './BudgetCategoryItem'
// import BudgetCategoryModal from './BudgetCategoryModal'
// import type { BudgetCategoryFormData, BudgetCategory as BudgetCategoryType } from '../../types/budget'

// const BudgetCategory: React.FC = () => {
//   // Zustand 상태와 액션들
//   const categories = useBudgetStore(selectCategories)
//   const loading = useBudgetStore(selectLoading)
//   const { fetchCategories, addCategory, updateCategory, deleteCategory } = useBudgetStore()

//   // 컴포넌트 마운트 시 데이터 로드
//   React.useEffect(() => {
//     fetchCategories()
//   }, [fetchCategories])

//   // 모달 상태 관리
//   const [modalState, setModalState] = React.useState({
//     isOpen: false,
//     type: 'add' as 'add' | 'edit',
//     editingId: null as number | null,
//     initialData: null as BudgetCategoryFormData | null,
//   })

//   // 모달 열기/닫기 핸들러들
//   const openAddModal = () => {
//     setModalState({ 
//       isOpen: true, 
//       type: 'add', 
//       editingId: null, 
//       initialData: null 
//     })
//   }

//   const openEditModal = (category: BudgetCategoryType) => {
//     setModalState({
//       isOpen: true,
//       type: 'edit',
//       editingId: category.id,
//       initialData: {
//         title: category.title,
//         used: category.used,
//         total: category.total,
//         color: category.color,
//       },
//     })
//   }

//   const closeModal = () => {
//     setModalState({ 
//       isOpen: false, 
//       type: 'add', 
//       editingId: null, 
//       initialData: null 
//     })
//   }

//   // 저장 핸들러
//   const handleSave = (formData: BudgetCategoryFormData) => {
//     if (modalState.type === 'add') {
//       addCategory(formData)
//     } else if (modalState.editingId !== null) {
//       updateCategory(modalState.editingId, formData)
//     }
//   }

//   // 삭제 핸들러
//   const handleDelete = (id: number) => {
//     if (window.confirm('이 카테고리를 삭제하시겠습니까?')) {
//       deleteCategory(id)
//     }
//   }

//   // 퍼센트 계산 유틸리티
//   const calculatePercentage = (used: number, total: number): number => {
//     return total > 0 ? Math.round((used / total) * 100) : 0
//   }

//   // 로딩 상태
//   if (loading) {
//     return (
//       <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
//         <div className="p-6">
//           <div className="flex items-center justify-center py-12">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500"></div>
//             <span className="ml-3 text-gray-600">로딩 중...</span>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <>
//       <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
//         <div className="p-6">
//           {/* 헤더 */}
//           <div className="flex justify-between items-center mb-6">
//             <div>
//               <h2 className="text-xl font-bold text-gray-900">예산 관리</h2>
//               <p className="text-gray-600">카테고리별 예산을 설정하고 관리하세요</p>
//             </div>
//             <button
//               onClick={openAddModal}
//               className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 font-medium transition-colors"
//             >
//               카테고리 추가
//             </button>
//           </div>

//           {/* 카테고리 목록 또는 빈 상태 */}
//           {categories.length === 0 ? (
//             <div className="text-center py-12">
//               <div className="text-gray-400 text-lg mb-2">📊</div>
//               <p className="text-gray-500 mb-4">아직 등록된 카테고리가 없습니다.</p>
//               <button 
//                 onClick={openAddModal} 
//                 className="text-yellow-600 hover:text-yellow-700 font-medium"
//               >
//                 첫 번째 카테고리 추가하기
//               </button>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {categories.map((category) => (
//                 <BudgetCategoryItem
//                   key={category.id}
//                   icon={category.icon}
//                   title={category.title}
//                   used={category.used}
//                   total={category.total}
//                   percentage={calculatePercentage(category.used, category.total)}
//                   color={category.color}
//                   onEdit={() => openEditModal(category)}
//                   onDelete={() => handleDelete(category.id)}
//                 />
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* 모달 */}
//       <BudgetCategoryModal
//         isOpen={modalState.isOpen}
//         onClose={closeModal}
//         title={modalState.type === 'add' ? '카테고리 추가' : '카테고리 수정'}
//         onSave={handleSave}
//         initialData={modalState.initialData}
//       />
//     </>
//   )
// }

// export default BudgetCategory