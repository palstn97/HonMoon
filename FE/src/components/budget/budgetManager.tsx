// import React, { useEffect, useState } from 'react';
// import { useBudgetStore } from '../../store/budgetStore';

// const BudgetManager: React.FC = () => {
//   const { budgets, checklists, loading, error, coupleId, actions } = useBudgetStore();
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);

//   // 폼 상태
//   const [selectedChecklistId, setSelectedChecklistId] = useState<number>(0);
//   const [total, setTotal] = useState<number>(0);

//   // 초기 데이터 불러오기
//   useEffect(() => {
//     if (coupleId) {
//       actions.fetchBudgets();
//       actions.fetchChecklists();
//     }
//   }, [coupleId, actions]);

//   // 저장 (등록 or 수정)
//   const handleSave = async () => {
//     if (!total || total <= 0) {
//       alert('예산 금액을 입력해주세요.');
//       return;
//     }
//     if (!selectedChecklistId) {
//       alert('체크리스트를 선택해주세요.');
//       return;
//     }

//     try {
//       if (editingId) {
//         await actions.updateBudget(editingId, {
//           checklistId: selectedChecklistId,
//           total,
//           spentAmount: 0,
//         });
//         setEditingId(null);
//       } else {
//         await actions.createBudget({
//           checklistId: selectedChecklistId,
//           total,
//           spentAmount: 0,
//         });
//       }
//       setShowForm(false);
//       setSelectedChecklistId(0);
//       setTotal(0);
//     } catch (err: any) {
//       alert(err.message || '예산 저장 실패');
//     }
//   };

//   // 삭제
//   const handleDelete = async (id: number) => {
//     if (!window.confirm('정말 삭제하시겠습니까?')) return;
//     try {
//       await actions.deleteBudget(id);
//     } catch (err: any) {
//       alert(err.message || '예산 삭제 실패');
//     }
//   };

//   // 수정 버튼 클릭
//   const handleEdit = (budgetId: number, checklistId: number, total: number) => {
//     setEditingId(budgetId);
//     setSelectedChecklistId(checklistId);
//     setTotal(total);
//     setShowForm(true);
//   };

//   if (loading) {
//     return <p className="text-gray-500">로딩 중...</p>;
//   }

//   if (error) {
//     return <p className="text-red-500">에러: {error}</p>;
//   }

//   return (
//     <div className="p-6 bg-white rounded-lg shadow-md">
//       <h2 className="text-xl font-bold mb-4">예산 관리</h2>

//       {/* 데이터 없음 */}
//       {budgets.length === 0 && !showForm && (
//         <div className="text-center">
//           <p className="mb-4 text-gray-600">예산을 입력해주세요</p>
//           <button
//             onClick={() => setShowForm(true)}
//             className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
//           >
//             예산 등록
//           </button>
//         </div>
//       )}

//       {/* 입력 폼 */}
//       {showForm && (
//         <div className="space-y-4 mb-6">
//           {/* 체크리스트 선택 */}
//           <div>
//             <label className="block mb-1 text-sm text-gray-700">카테고리 선택</label>
//             <select
//               value={selectedChecklistId}
//               onChange={(e) => setSelectedChecklistId(Number(e.target.value))}
//               className="w-full p-2 border rounded"
//             >
//               <option value={0}>카테고리를 선택하세요</option>
//               {checklists.map((cl) => (
//                 <option key={cl.id} value={cl.categoryId}>
//                   {cl.categoryName} ({cl.importance})
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* 예산 금액 */}
//           <div>
//             <label className="block mb-1 text-sm text-gray-700">예산 금액</label>
//             <input
//               type="number"
//               value={total}
//               onChange={(e) => setTotal(Number(e.target.value))}
//               className="w-full p-2 border rounded"
//               placeholder="예산 금액"
//             />
//           </div>

//           {/* 버튼 */}
//           <div className="flex gap-2">
//             <button
//               onClick={handleSave}
//               className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
//             >
//               {editingId ? '수정' : '저장'}
//             </button>
//             <button
//               onClick={() => {
//                 setShowForm(false);
//                 setEditingId(null);
//                 setSelectedChecklistId(0);
//                 setTotal(0);
//               }}
//               className="flex-1 px-4 py-2 border rounded hover:bg-gray-100"
//             >
//               취소
//             </button>
//           </div>
//         </div>
//       )}

//       {/* 데이터 있음 → 목록 */}
//       {budgets.length > 0 && (
//         <ul className="space-y-3">
//           {budgets.map((b) => (
//             <li
//               key={b.checklistId}
//               className="flex justify-between items-center p-3 border rounded bg-gray-50"
//             >
//               <div>
//                 <span className="font-medium">
//                   {b.checklistId}번 - {checklists.find((cl) => cl.categoryId === b.checklistId)?.categoryName || '카테고리'} :{' '}
//                   {b.total.toLocaleString()}원
//                 </span>
//                 <div className="text-sm text-gray-500">
//                   사용 금액: {b.spentAmount.toLocaleString()}원
//                 </div>
//               </div>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => handleEdit(b.checklistId, b.checklistId, b.total)}
//                   className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
//                 >
//                   수정
//                 </button>
//                 <button
//                   onClick={() => handleDelete(b.checklistId)}
//                   className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
//                 >
//                   삭제
//                 </button>
//               </div>
//             </li>
//           ))}
//         </ul>
//       )}

//       {/* 추가 등록 버튼 */}
//       {budgets.length > 0 && !showForm && (
//         <div className="mt-4 text-right">
//           <button
//             onClick={() => setShowForm(true)}
//             className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
//           >
//             예산 등록
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BudgetManager;
