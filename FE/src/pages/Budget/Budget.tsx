// // src/pages/Budget/Budget.tsx
// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';

// import BudgetSetting from '../../components/budget/BudgetSetting';
// import BudgetCategory from '../../components/budget/BudgetCategory';
// import RecentExpenses from '../../components/budget/RecentExpenses';
// import TodoList from '../../components/budget/TodoList'; // 추가
// import CardBanner from '../../components/budget/CardBanner';

// export default function Budget() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
//         {/* 페이지 헤더 */}
//         <div className="mb-12">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">예산 설정</h1>
//           <p className="text-gray-600">예산 항목을 설정하고 관리하세요</p>
//         </div>
        
//         {/* 나머지는 기존 코드 그대로 */}
//         <div className="mb-12">
//           <BudgetSetting />
//         </div>
        
//         <div className="mb-12">
//           <BudgetCategory />
//         </div>
        
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
//           <RecentExpenses />
//           <TodoList />
//         </div>
        
//         <CardBanner onNavigate={() => navigate('/budget/card-recommend')} />
//       </div>
//     </div>
//   );
// }

// // // 아래로 해야 토큰 연결이 되는데 500에러;;;
// // // src/pages/Budget/Budget.tsx
// // import React, { useState, useEffect, useRef } from 'react';
// // import { useNavigate } from 'react-router-dom';

// // import BudgetSetting from '../../components/budget/BudgetSetting';
// // import BudgetCategory from '../../components/budget/BudgetCategory';
// // import RecentExpenses from '../../components/budget/RecentExpenses';
// // import TodoList from '../../components/budget/TodoList';
// // import CardBanner from '../../components/budget/CardBanner';

// // // API 서비스와 스토어 import
// // import { budgetApiService } from '../../types/budget';
// // import { useBudgetStore } from '../../store/budgetStore';

// // export default function Budget() {
// //   const navigate = useNavigate();
// //   const { loading, error, fetchCategories } = useBudgetStore();

// //   // 컴포넌트 마운트 시 API 설정 및 데이터 로딩
// //   useEffect(() => {
// //     // 1. 인증 토큰 설정
// //     const initializeAPI = () => {
// //       // 방법 1: localStorage에서 토큰 가져오기
// //       const token = localStorage.getItem('authToken');
      
// //       // 방법 2: 다른 auth store에서 토큰 가져오기 (예시)
// //       // const { token } = useAuthStore.getState();
      
// //       if (token) {
// //         budgetApiService.setToken(token);
// //         console.log('API 토큰 설정 완료');
// //       } else {
// //         console.warn('인증 토큰이 없습니다. 로그인이 필요할 수 있습니다.');
// //         // 필요시 로그인 페이지로 리다이렉트
// //         // navigate('/login');
// //       }
// //     };

// //     // 2. 초기 데이터 로딩
// //     const loadInitialData = async () => {
// //       try {
// //         await fetchCategories();
// //         console.log('예산 데이터 로딩 완료');
// //       } catch (error) {
// //         console.error('예산 데이터 로딩 실패:', error);
// //       }
// //     };

// //     // 순서대로 실행
// //     initializeAPI();
// //     loadInitialData();
// //   }, []); // 빈 배열 = 컴포넌트 마운트 시 한 번만 실행

// //   // 로딩 상태 처리
// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
// //           <p className="text-gray-600">데이터를 불러오는 중...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // 에러 상태 처리
// //   if (error) {
// //     return (
// //       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="text-red-500 text-xl mb-4">⚠️ 오류가 발생했습니다</div>
// //           <p className="text-gray-600 mb-4">{error}</p>
// //           <button 
// //             onClick={() => window.location.reload()}
// //             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
// //           >
// //             페이지 새로고침
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
// //         {/* 페이지 헤더 */}
// //         <div className="mb-12">
// //           <h1 className="text-3xl font-bold text-gray-900 mb-2">예산 설정</h1>
// //           <p className="text-gray-600">예산 항목을 설정하고 관리하세요</p>
          
// //           {/* 개발용: API 연결 상태 표시 (나중에 제거) */}
// //           {process.env.NODE_ENV === 'development' && (
// //             <div className="mt-4 p-2 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
// //               API 연결 상태: {error ? '연결 실패' : '정상'}
// //             </div>
// //           )}
// //         </div>
        
// //         {/* 기존 컴포넌트들 */}
// //         <div className="mb-12">
// //           <BudgetSetting />
// //         </div>
        
// //         <div className="mb-12">
// //           <BudgetCategory />
// //         </div>
        
// //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
// //           <RecentExpenses />
// //           <TodoList />
// //         </div>
        
// //         <CardBanner onNavigate={() => navigate('/budget/card-recommend')} />
// //       </div>
// //     </div>
// //   );
// // }