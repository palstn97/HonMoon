// import React from 'react';
// import { Trash2 } from 'lucide-react';

// const Decision = ({ selectedServices = [], onRemoveService, onContactService }) => {
//   // 목업 데이터 (개발용)
//   const mockServices = [
//     {
//       id: 1,
//       category: '웨딩홀',
//       name: '그랜드 웨딩홀',
//       location: '강남구',
//       phone: '02-1234-5678',
//       description: '서울 강남 지역에서 최저가 프리미엄 웨딩홀로, 최대 300명까지 수용 가능합니다.',
//       price: 20000000,
//       image: null
//     },
//     {
//       id: 2,
//       category: '웨딩드레스',
//       name: '로즈 웨딩드레스',
//       location: '서초구',
//       phone: '02-9876-5432',
//       description: '유럽 직수입 프리미엄 드레스와 국내 제작 맞춤 드레스를 제공합니다.',
//       price: 3000000,
//       image: null
//     },
//     {
//       id: 3,
//       category: '스튜디오',
//       name: '스윗 포토 스튜디오',
//       location: '마포구',
//       phone: '02-5555-1234',
//       description: '자연광이 아름다운 스튜디오에서 로맨틱한 웨딩 촬영을 진행합니다.',
//       price: 2000000,
//       image: null
//     },
//     {
//       id: 4,
//       category: '메이크업',
//       name: '뷰티 메이크업 살롱',
//       location: '송파구',
//       phone: '02-7777-8888',
//       description: '20년 경력의 전문 메이크업 아티스트가 완벽한 브라이덜 룩을 완성해드립니다.',
//       price: 600000,
//       image: null
//     }
//   ];

//   // 목업 데이터 사용 (실제 데이터가 없을 때)
//   const displayServices = selectedServices.length > 0 ? selectedServices : mockServices;
  
//   // 빈 상태일 때 보여줄 컴포넌트 (목업 데이터가 있으므로 실제로는 보이지 않음)
//   if (!displayServices || displayServices.length === 0) {
//     return (
//       <div className="absolute inset-0 bg-theme-bg overflow-auto">
//         <div className="pt-36">
//           <div className="text-center py-16">
//           <div className="max-w-md mx-auto">
//             <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
//               <div className="text-gray-400 text-2xl">📋</div>
//             </div>
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">
//               선택된 업체가 없습니다
//             </h2>
//             <p className="text-gray-600 mb-8">
//               웨딩 준비에 필요한 업체들을 먼저 선택해주세요.
//             </p>
//             <button className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-8 rounded-xl font-semibold transition-colors">
//               업체 선택하러 가기
//             </button>
//           </div>
//         </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="absolute inset-0 bg-theme-bg overflow-auto">
//       <div className="pt-36">
//         {/* 메인 타이틀 섹션 */}
//         <div className="text-center py-12 bg-theme-card">
//         <h1 className="text-4xl font-bold text-theme-text mb-4">
//           완벽한 나의 웨딩
//         </h1>
//         <p className="text-lg text-theme-muted mb-12">
//           최종 선택을 한 눈에 확인하고 관리하세요.
//         </p>
//       </div>

//       {/* 선택된 서비스 목록 */}
//       <div className="max-w-6xl mx-auto px-4 py-8">
//         <div className="space-y-6">
//           {displayServices.map((service) => (
//             <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative">
//               {/* 카테고리 태그 - 우측 상단 */}
//               <div className="absolute top-4 right-4 z-10">
//                 <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
//                   {service.category}
//                 </span>
//               </div>
              
//               <div className="flex">
//                 {/* 이미지 섹션 - 좌측 전체 */}
//                 <div className="relative w-80 h-80 flex-shrink-0">
//                   {service.image ? (
//                     <img 
//                       src={service.image} 
//                       alt={service.name}
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
//                       <span className="text-gray-500">{service.category} 이미지</span>
//                     </div>
//                   )}
//                 </div>

//                 {/* 내용 섹션 */}
//                 <div className="flex-1 p-8">
//                   <div className="flex flex-col h-full">
//                     <div className="flex-1">
//                       <h3 className="text-2xl font-bold text-gray-900 mb-6">{service.name}</h3>

//                       {/* 위치 및 전화번호 섹션 */}
//                       <div className="mb-6">
//                         {service.location && (
//                           <p className="text-lg text-gray-700 mb-2">{service.location}</p>
//                         )}
//                         {service.phone && (
//                           <p className="text-lg text-gray-700 mb-2">{service.phone}</p>
//                         )}
//                       </div>

//                       {/* 메모 섹션 */}
//                       {service.description && (
//                         <div className="mb-6">
//                           <h4 className="font-semibold text-gray-900 mb-3">메모</h4>
//                           <p className="text-gray-600 leading-relaxed">{service.description}</p>
//                         </div>
//                       )}
//                     </div>

//                     <div className="flex justify-between items-center mt-auto">
//                       <div className="text-2xl font-bold text-gray-900">
//                         {typeof service.price === 'number' 
//                           ? `${service.price.toLocaleString()}원` 
//                           : service.price || '가격 문의'}
//                       </div>
                      
//                       <div className="flex space-x-4">
//                         <button 
//                           onClick={() => onContactService?.(service)}
//                           className="bg-rose-300 hover:bg-rose-500 text-white py-3 px-8 rounded-xl font-semibold transition-colors"
//                         >
//                           연락하기
//                         </button>
//                         <button 
//                           onClick={() => onRemoveService?.(service.id)}
//                           className="p-3 border border-red-300 rounded-xl hover:bg-red-50 transition-colors group"
//                         >
//                           <Trash2 className="w-5 h-5 text-red-500 group-hover:text-red-600" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* CTA 섹션 */}
//         <div className="text-center py-16 bg-white rounded-2xl mt-12">
//           <p className="text-lg text-gray-600 mb-8">
//             다른 선택을 원하시나요?
//           </p>
          
//           <div className="flex justify-center space-x-4">
//             <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 px-8 rounded-xl font-semibold transition-colors">
//               장바구니로 돌아가기
//             </button>
//             <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 py-4 px-8 rounded-xl font-semibold transition-colors">
//               업체 관리로 돌아가기
//             </button>
//           </div>
//         </div>
//       </div>
//       </div>
//     </div>
//   );
// };

// export default Decision;

import React from 'react';
import { Trash2 } from 'lucide-react';

const Decision = ({ selectedServices = [], onRemoveService, onContactService }) => {
  // 목업 데이터 (개발용)
  const mockServices = [
    {
      id: 1,
      category: '웨딩홀',
      name: '그랜드 웨딩홀',
      location: '강남구',
      phone: '02-1234-5678',
      description: '서울 강남 지역에서 최저가 프리미엄 웨딩홀로, 최대 300명까지 수용 가능합니다.',
      price: 20000000,
      image: null
    },
    {
      id: 2,
      category: '웨딩드레스',
      name: '로즈 웨딩드레스',
      location: '서초구',
      phone: '02-9876-5432',
      description: '유럽 직수입 프리미엄 드레스와 국내 제작 맞춤 드레스를 제공합니다.',
      price: 3000000,
      image: null
    },
    {
      id: 3,
      category: '스튜디오',
      name: '스윗 포토 스튜디오',
      location: '마포구',
      phone: '02-5555-1234',
      description: '자연광이 아름다운 스튜디오에서 로맨틱한 웨딩 촬영을 진행합니다.',
      price: 2000000,
      image: null
    },
    {
      id: 4,
      category: '메이크업',
      name: '뷰티 메이크업 살롱',
      location: '송파구',
      phone: '02-7777-8888',
      description: '20년 경력의 전문 메이크업 아티스트가 완벽한 브라이덜 룩을 완성해드립니다.',
      price: 600000,
      image: null
    }
  ];

  // 목업 데이터 사용 (실제 데이터가 없을 때)
  const displayServices = selectedServices.length > 0 ? selectedServices : mockServices;
  
  // 빈 상태일 때 보여줄 컴포넌트 (목업 데이터가 있으므로 실제로는 보이지 않음)
  if (!displayServices || displayServices.length === 0) {
    return (
      <div className="min-h-screen bg-theme-bg">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-gray-400 text-2xl">📋</div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                선택된 업체가 없습니다
              </h2>
              <p className="text-gray-600 mb-8">
                웨딩 준비에 필요한 업체들을 먼저 선택해주세요.
              </p>
              <button className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-8 rounded-xl font-semibold transition-colors">
                업체 선택하러 가기
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-theme-bg">
      {/* 메인 타이틀 섹션 */}
      <div className="text-center py-12 bg-theme-card">
        <h1 className="text-4xl font-bold text-theme-text mb-4">
          완벽한 나의 웨딩
        </h1>
        <p className="text-lg text-theme-muted mb-12">
          최종 선택을 한 눈에 확인하고 관리하세요.
        </p>
      </div>

      {/* 선택된 서비스 목록 */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {displayServices.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative">
              {/* 카테고리 태그 - 우측 상단 */}
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                  {service.category}
                </span>
              </div>
              
              <div className="flex flex-col md:flex-row">
                {/* 이미지 섹션 */}
                <div className="relative w-full md:w-80 h-64 md:h-auto flex-shrink-0">
                  {service.image ? (
                    <img 
                      src={service.image} 
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                      <span className="text-gray-500">{service.category} 이미지</span>
                    </div>
                  )}
                </div>

                {/* 내용 섹션 */}
                <div className="flex-1 p-6 md:p-8">
                  <div className="flex flex-col h-full">
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">{service.name}</h3>

                      {/* 위치 및 전화번호 섹션 */}
                      <div className="mb-4 md:mb-6">
                        {service.location && (
                          <p className="text-base md:text-lg text-gray-700 mb-2">{service.location}</p>
                        )}
                        {service.phone && (
                          <p className="text-base md:text-lg text-gray-700 mb-2">{service.phone}</p>
                        )}
                      </div>

                      {/* 메모 섹션 */}
                      {service.description && (
                        <div className="mb-4 md:mb-6">
                          <h4 className="font-semibold text-gray-900 mb-3">메모</h4>
                          <p className="text-gray-600 leading-relaxed text-sm md:text-base">{service.description}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-auto">
                      <div className="text-xl md:text-2xl font-bold text-gray-900">
                        {typeof service.price === 'number' 
                          ? `${service.price.toLocaleString()}원` 
                          : service.price || '가격 문의'}
                      </div>
                      
                      <div className="flex space-x-4">
                        <button 
                          onClick={() => onContactService?.(service)}
                          className="bg-rose-300 hover:bg-rose-500 text-white py-3 px-6 md:px-8 rounded-xl font-semibold transition-colors"
                        >
                          연락하기
                        </button>
                        <button 
                          onClick={() => onRemoveService?.(service.id)}
                          className="p-3 border border-red-300 rounded-xl hover:bg-red-50 transition-colors group"
                        >
                          <Trash2 className="w-5 h-5 text-red-500 group-hover:text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA 섹션 */}
        <div className="text-center py-16 bg-white rounded-2xl mt-12">
          <p className="text-lg text-gray-600 mb-8">
            다른 선택을 원하시나요?
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 px-8 rounded-xl font-semibold transition-colors">
              장바구니로 돌아가기
            </button>
            <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 py-4 px-8 rounded-xl font-semibold transition-colors">
              업체 관리로 돌아가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Decision;