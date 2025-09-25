// import React from 'react'
// import type { BudgetCategoryFormData } from '../../types/budget'

// interface BudgetCategoryModalProps {
//   isOpen: boolean
//   onClose: () => void
//   title: string
//   onSave: (data: BudgetCategoryFormData) => void
//   initialData: BudgetCategoryFormData | null
// }

// const BudgetCategoryModal: React.FC<BudgetCategoryModalProps> = ({
//   isOpen,
//   onClose,
//   title,
//   onSave,
//   initialData,
// }) => {
//   const [formData, setFormData] = React.useState<BudgetCategoryFormData>({
//     title: '',
//     used: 0,
//     total: 0,
//     color: 'yellow',
//   })

//   React.useEffect(() => {
//     if (initialData) {
//       setFormData(initialData)
//     } else {
//       setFormData({ title: '', used: 0, total: 0, color: 'yellow' })
//     }
//   }, [initialData, isOpen])

//   const handleSave = () => {
//     if (formData.title.trim()) {
//       onSave(formData)
//       onClose()
//     }
//   }

//   if (!isOpen) return null

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
//             <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
//               <path
//                 d="M18 6L6 18M6 6l12 12"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </button>
//         </div>

//         {/* 입력 폼 */}
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               카테고리 이름
//             </label>
//             <input
//               type="text"
//               value={formData.title}
//               onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//               placeholder="카테고리 이름을 입력하세요"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               사용 금액
//             </label>
//             <input
//               type="number"
//               value={formData.used}
//               onChange={(e) => setFormData({ ...formData, used: Number(e.target.value) || 0 })}
//               placeholder="사용한 금액을 입력하세요"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               예산
//             </label>
//             <input
//               type="number"
//               value={formData.total}
//               onChange={(e) => setFormData({ ...formData, total: Number(e.target.value) || 0 })}
//               placeholder="예산을 입력하세요"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               색상
//             </label>
//             <select
//               value={formData.color}
//               onChange={(e) => setFormData({ ...formData, color: e.target.value as 'red' | 'yellow' | 'green' })}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="red">빨간색</option>
//               <option value="yellow">노란색</option>
//               <option value="green">초록색</option>
//             </select>
//           </div>
//         </div>

//         {/* 버튼 */}
//         <div className="flex justify-end gap-2 mt-6">
//           <button 
//             onClick={onClose} 
//             className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
//           >
//             취소
//           </button>
//           <button 
//             onClick={handleSave} 
//             className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
//           >
//             저장
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default BudgetCategoryModal