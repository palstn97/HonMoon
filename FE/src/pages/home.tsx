// import React from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import JourneySimple from '../components/card/JourneySimple';

// export default function Home() {
//   const { isLoggedIn, user } = useAuth();

//   // 샘플 여정 데이터 (이미지와 동일하게)
//   const journeyData = [
//     {
//       title: '웨딩 드레스 & 정장 준비',
//       subtitle:
//         '웨딩드레스, 정장, 신발, 속옷, 액세서리 등 신랑신부 의상을 준비하는 단계입니다.',
//       badge: '2024.03',
//       items: [
//         { label: '웨딩드레스', completed: true },
//         { label: '정장', completed: true },
//         { label: '신발', completed: false },
//         { label: '속옷', completed: false },
//       ],
//       theme: 'yellow' as const,
//       status: 'in-progress' as const,
//       progress: 60,
//     },
//     {
//       title: '웨딩촬영 준비하기',
//       subtitle:
//         '스냅촬영, 본식촬영 스튜디오 예약 및 촬영 일정을 잡는 단계입니다.',
//       badge: '2024.02',
//       items: [
//         { label: '스튜디오 예약', completed: true },
//         { label: '촬영 일정', completed: false },
//         { label: '메이크업', completed: false },
//       ],
//       theme: 'yellow' as const,
//       status: 'in-progress' as const,
//       progress: 33,
//     },
//     {
//       title: '스드메 & 웨딩 준비',
//       subtitle:
//         '스튜디오, 드레스, 메이크업 예약 및 웨딩홀 계약을 진행하는 단계입니다.',
//       badge: '2024.01',
//       items: [
//         { label: '웨딩홀', completed: true },
//         { label: '스튜디오', completed: true },
//         { label: '드레스', completed: true },
//         { label: '메이크업', completed: false },
//       ],
//       theme: 'orange' as const,
//       status: 'in-progress' as const,
//       progress: 75,
//     },
//     {
//       title: '신혼 여행지 정하기',
//       subtitle:
//         '허니문 여행지 선정, 항공편 예약, 숙소 예약 등을 준비하는 단계입니다.',
//       badge: '2024.04',
//       items: [
//         { label: '여행지 선정', completed: false },
//         { label: '항공편', completed: false },
//         { label: '숙소', completed: false },
//       ],
//       theme: 'blue' as const,
//       status: 'upcoming' as const,
//       progress: 0,
//     },
//     {
//       title: '웨딩 인비테이션 제작',
//       subtitle: '청첩장 디자인 선택, 인쇄, 발송 준비를 하는 단계입니다.',
//       badge: '2024.02',
//       items: [
//         { label: '디자인 선택', completed: false },
//         { label: '인쇄', completed: false },
//         { label: '발송', completed: false },
//       ],
//       theme: 'blue' as const,
//       status: 'upcoming' as const,
//       progress: 0,
//     },
//     {
//       title: '웨딩 답례품 선정',
//       subtitle: '하객들에게 드릴 답례품을 선정하고 주문하는 단계입니다.',
//       badge: '2024.03',
//       items: [
//         { label: '답례품 선정', completed: false },
//         { label: '주문', completed: false },
//       ],
//       theme: 'blue' as const,
//       status: 'upcoming' as const,
//       progress: 0,
//     },
//     {
//       title: '웨딩 플라워 & 부케',
//       subtitle:
//         '신부 부케, 웨딩홀 장식용 꽃, 부토니아 등을 준비하는 단계입니다.',
//       badge: '2024.03',
//       items: [
//         { label: '신부 부케', completed: false },
//         { label: '장식용 꽃', completed: false },
//         { label: '부토니아', completed: false },
//       ],
//       theme: 'blue' as const,
//       status: 'upcoming' as const,
//       progress: 0,
//     },
//     {
//       title: '웨딩 헤어 & 메이크업',
//       subtitle:
//         '웨딩 당일 헤어스타일과 메이크업을 결정하고 리허설을 진행합니다.',
//       badge: '2024.03',
//       items: [
//         { label: '헤어스타일', completed: false },
//         { label: '메이크업', completed: false },
//         { label: '리허설', completed: false },
//       ],
//       theme: 'blue' as const,
//       status: 'upcoming' as const,
//       progress: 0,
//     },
//     {
//       title: '혼인신고',
//       subtitle: '혼인신고서 작성 및 제출, 필요 서류 준비를 하는 단계입니다.',
//       badge: '언제든',
//       items: [
//         { label: '서류 준비', completed: false },
//         { label: '신고서 작성', completed: false },
//         { label: '제출', completed: false },
//       ],
//       theme: 'blue' as const,
//       status: 'upcoming' as const,
//       progress: 0,
//     },
//   ];

//   if (isLoggedIn && user) {
//     return (
//       <div className="bg-theme-bg">
//         <div style={{ paddingTop: '96px' }}>
//           {/* 헤더 섹션 */}
//           <div
//             style={{
//               background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
//               padding: '48px 24px',
//               marginBottom: '24px',
//             }}
//           >
//             <div
//               style={{
//                 maxWidth: '1142px',
//                 margin: '0 auto',
//                 textAlign: 'center',
//               }}
//             >
//               <div
//                 style={{
//                   width: '64px',
//                   height: '64px',
//                   backgroundColor: '#fbbf24',
//                   borderRadius: '50%',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   margin: '0 auto 16px auto',
//                   fontSize: '28px',
//                 }}
//               >
//                 👋
//               </div>
//               <h1
//                 style={{
//                   fontSize: '28px',
//                   fontWeight: '700',
//                   color: '#111827',
//                   margin: '0 0 8px 0',
//                 }}
//               >
//                 안녕하세요, 데모 사용자님! 👋
//               </h1>
//               <p
//                 style={{
//                   fontSize: '16px',
//                   color: '#6b7280',
//                   margin: '0 0 24px 0',
//                   lineHeight: '1.5',
//                 }}
//               >
//                 결혼준비 여행을 시작하기 위해 웨딩 일정을 등록해 주세요
//               </p>
//               <button
//                 style={{
//                   backgroundColor: '#3b82f6',
//                   color: 'white',
//                   padding: '12px 24px',
//                   borderRadius: '8px',
//                   border: 'none',
//                   fontSize: '16px',
//                   fontWeight: '500',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease',
//                 }}
//                 onMouseOver={(e) =>
//                   ((e.target as HTMLButtonElement).style.backgroundColor =
//                     '#2563eb')
//                 }
//                 onMouseOut={(e) =>
//                   ((e.target as HTMLButtonElement).style.backgroundColor =
//                     '#3b82f6')
//                 }
//               >
//                 웨딩 일정 등록하기 (웨딩 날짜만 입력해 주세요!)
//               </button>
//             </div>
//           </div>

//           {/* 메인 콘텐츠 */}
//           <div
//             style={{
//               maxWidth: '1142px',
//               margin: '0 auto',
//               padding: '0 24px',
//             }}
//           >
//             {/* 여정 리스트 헤더 */}
//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 alignItems: 'center',
//                 marginBottom: '24px',
//               }}
//             >
//               <h2
//                 style={{
//                   fontSize: '20px',
//                   fontWeight: '600',
//                   color: '#111827',
//                   margin: '0',
//                 }}
//               >
//                 결혼준비 여정
//               </h2>
//               <span
//                 style={{
//                   fontSize: '14px',
//                   color: '#6b7280',
//                 }}
//               >
//                 총 9개
//               </span>
//             </div>

//             {/* 여정 카드들 */}
//             <div style={{ marginBottom: '48px' }}>
//               {journeyData.map((journey, index) => (
//                 <JourneySimple
//                   key={index}
//                   index={index}
//                   title={journey.title}
//                   subtitle={journey.subtitle}
//                   badge={journey.badge}
//                   items={journey.items}
//                   theme={journey.theme}
//                   status={journey.status}
//                   progress={journey.progress}
//                 />
//               ))}
//             </div>

//             {/* 페이지네이션 */}
//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 gap: '16px',
//                 marginBottom: '48px',
//               }}
//             >
//               <button
//                 style={{
//                   width: '32px',
//                   height: '32px',
//                   borderRadius: '50%',
//                   backgroundColor: '#e5e7eb',
//                   border: 'none',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: '#6b7280',
//                   cursor: 'pointer',
//                   fontSize: '14px',
//                 }}
//               >
//                 ←
//               </button>
//               <span
//                 style={{
//                   fontSize: '14px',
//                   color: '#6b7280',
//                 }}
//               >
//                 1
//               </span>
//               <button
//                 style={{
//                   width: '32px',
//                   height: '32px',
//                   borderRadius: '50%',
//                   backgroundColor: '#e5e7eb',
//                   border: 'none',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: '#6b7280',
//                   cursor: 'pointer',
//                   fontSize: '14px',
//                 }}
//               >
//                 →
//               </button>
//               <span
//                 style={{
//                   fontSize: '14px',
//                   color: '#6b7280',
//                   marginLeft: '16px',
//                 }}
//               >
//                 2/3페이지
//               </span>
//             </div>
//           </div>

//           {/* 하단 섹션 */}
//           <div
//             style={{
//               backgroundColor: 'white',
//               padding: '64px 24px',
//               textAlign: 'center',
//             }}
//           >
//             <div
//               style={{
//                 maxWidth: '1142px',
//                 margin: '0 auto',
//               }}
//             >
//               <h2
//                 style={{
//                   fontSize: '24px',
//                   fontWeight: '700',
//                   color: '#111827',
//                   margin: '0 0 16px 0',
//                 }}
//               >
//                 완벽한 웨딩을 위한 모든 것
//               </h2>
//               <p
//                 style={{
//                   fontSize: '16px',
//                   color: '#6b7280',
//                   margin: '0 0 48px 0',
//                 }}
//               >
//                 체계적인 준비로 완벽한 결혼식을 만들어 보세요. 모든 단계를
//                 도와드립니다.
//               </p>

//               <div
//                 style={{
//                   display: 'grid',
//                   gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
//                   gap: '32px',
//                   maxWidth: '800px',
//                   margin: '0 auto',
//                 }}
//               >
//                 <div style={{ textAlign: 'center' }}>
//                   <div
//                     style={{
//                       width: '48px',
//                       height: '48px',
//                       backgroundColor: '#dbeafe',
//                       borderRadius: '50%',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       margin: '0 auto 12px auto',
//                     }}
//                   >
//                     <div
//                       style={{
//                         width: '24px',
//                         height: '24px',
//                         backgroundColor: '#3b82f6',
//                         borderRadius: '50%',
//                       }}
//                     ></div>
//                   </div>
//                   <h3
//                     style={{
//                       fontSize: '16px',
//                       fontWeight: '600',
//                       color: '#111827',
//                       margin: '0 0 8px 0',
//                     }}
//                   >
//                     체계적 관리
//                   </h3>
//                   <p
//                     style={{
//                       fontSize: '14px',
//                       color: '#6b7280',
//                       margin: '0',
//                     }}
//                   >
//                     모든 준비 과정을 단계별로
//                   </p>
//                 </div>

//                 <div style={{ textAlign: 'center' }}>
//                   <div
//                     style={{
//                       width: '48px',
//                       height: '48px',
//                       backgroundColor: '#fce7f3',
//                       borderRadius: '50%',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       margin: '0 auto 12px auto',
//                     }}
//                   >
//                     <div
//                       style={{
//                         width: '24px',
//                         height: '24px',
//                         backgroundColor: '#ec4899',
//                         borderRadius: '50%',
//                       }}
//                     ></div>
//                   </div>
//                   <h3
//                     style={{
//                       fontSize: '16px',
//                       fontWeight: '600',
//                       color: '#111827',
//                       margin: '0 0 8px 0',
//                     }}
//                   >
//                     맞춤 플래닝
//                   </h3>
//                   <p
//                     style={{
//                       fontSize: '14px',
//                       color: '#6b7280',
//                       margin: '0',
//                     }}
//                   >
//                     개인별 맞춤 계획 수립
//                   </p>
//                 </div>

//                 <div style={{ textAlign: 'center' }}>
//                   <div
//                     style={{
//                       width: '48px',
//                       height: '48px',
//                       backgroundColor: '#fef2f2',
//                       borderRadius: '50%',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       margin: '0 auto 12px auto',
//                     }}
//                   >
//                     <div
//                       style={{
//                         width: '24px',
//                         height: '24px',
//                         backgroundColor: '#ef4444',
//                         borderRadius: '50%',
//                       }}
//                     ></div>
//                   </div>
//                   <h3
//                     style={{
//                       fontSize: '16px',
//                       fontWeight: '600',
//                       color: '#111827',
//                       margin: '0 0 8px 0',
//                     }}
//                   >
//                     예산 관리
//                   </h3>
//                   <p
//                     style={{
//                       fontSize: '14px',
//                       color: '#6b7280',
//                       margin: '0',
//                     }}
//                   >
//                     스마트한 예산 계획
//                   </p>
//                 </div>

//                 <div style={{ textAlign: 'center' }}>
//                   <div
//                     style={{
//                       width: '48px',
//                       height: '48px',
//                       backgroundColor: '#f0fdf4',
//                       borderRadius: '50%',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       margin: '0 auto 12px auto',
//                     }}
//                   >
//                     <div
//                       style={{
//                         width: '24px',
//                         height: '24px',
//                         backgroundColor: '#22c55e',
//                         borderRadius: '50%',
//                       }}
//                     ></div>
//                   </div>
//                   <h3
//                     style={{
//                       fontSize: '16px',
//                       fontWeight: '600',
//                       color: '#111827',
//                       margin: '0 0 8px 0',
//                     }}
//                   >
//                     실시간 추적
//                   </h3>
//                   <p
//                     style={{
//                       fontSize: '14px',
//                       color: '#6b7280',
//                       margin: '0',
//                     }}
//                   >
//                     진행 상황 실시간 확인
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // 로그인하지 않은 사용자용 페이지 (기존 유지하되 인라인 스타일로)
//   return (
//     <div
//       style={{
       
//         inset: 0,
//         background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
//         overflow: 'auto',
//       }}
//     >
//       <div style={{ paddingTop: '96px' }}>
//         <div
//           style={{
//             maxWidth: '1200px',
//             margin: '0 auto',
//             padding: '48px 24px',
//           }}
//         >
//           <div
//             style={{
//               textAlign: 'center',
//               marginBottom: '48px',
//             }}
//           >
//             <h1
//               style={{
//                 fontSize: '48px',
//                 fontWeight: '700',
//                 color: '#111827',
//                 margin: '0 0 24px 0',
//               }}
//             >
//               혼문에 오신 것을 환영합니다 💕
//             </h1>
//             <p
//               style={{
//                 fontSize: '20px',
//                 color: '#6b7280',
//                 margin: '0 0 32px 0',
//               }}
//             >
//               완벽한 결혼준비를 위한 당신의 웨딩 플래너
//             </p>
//           </div>

//           <div style={{ marginTop: '64px', textAlign: 'center' }}>
//             <h2
//               style={{
//                 fontSize: '32px',
//                 fontWeight: '700',
//                 color: '#111827',
//                 margin: '0 0 32px 0',
//               }}
//             >
//               혼문과 함께하는 완벽한 결혼준비
//             </h2>
//             <div
//               style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
//                 gap: '32px',
//                 maxWidth: '1000px',
//                 margin: '0 auto',
//               }}
//             >
//               <div
//                 style={{
//                   backgroundColor: 'white',
//                   borderRadius: '16px',
//                   padding: '32px',
//                   boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
//                 }}
//               >
//                 <div
//                   style={{
//                     width: '64px',
//                     height: '64px',
//                     backgroundColor: '#fce7f3',
//                     borderRadius: '50%',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     margin: '0 auto 16px auto',
//                   }}
//                 >
//                   📅
//                 </div>
//                 <h3
//                   style={{
//                     fontSize: '20px',
//                     fontWeight: '600',
//                     color: '#111827',
//                     margin: '0 0 8px 0',
//                   }}
//                 >
//                   체계적인 일정 관리
//                 </h3>
//                 <p
//                   style={{
//                     color: '#6b7280',
//                     margin: '0',
//                   }}
//                 >
//                   결혼 준비의 모든 단계를 체계적으로 관리하고 추적하세요
//                 </p>
//               </div>

//               <div
//                 style={{
//                   backgroundColor: 'white',
//                   borderRadius: '16px',
//                   padding: '32px',
//                   boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
//                 }}
//               >
//                 <div
//                   style={{
//                     width: '64px',
//                     height: '64px',
//                     backgroundColor: '#f3e8ff',
//                     borderRadius: '50%',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     margin: '0 auto 16px auto',
//                   }}
//                 >
//                   💕
//                 </div>
//                 <h3
//                   style={{
//                     fontSize: '20px',
//                     fontWeight: '600',
//                     color: '#111827',
//                     margin: '0 0 8px 0',
//                   }}
//                 >
//                   맞춤형 체크리스트
//                 </h3>
//                 <p
//                   style={{
//                     color: '#6b7280',
//                     margin: '0',
//                   }}
//                 >
//                   개인의 스타일과 예산에 맞는 맞춤형 체크리스트를 제공합니다
//                 </p>
//               </div>

//               <div
//                 style={{
//                   backgroundColor: 'white',
//                   borderRadius: '16px',
//                   padding: '32px',
//                   boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
//                 }}
//               >
//                 <div
//                   style={{
//                     width: '64px',
//                     height: '64px',
//                     backgroundColor: '#fef3c7',
//                     borderRadius: '50%',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     margin: '0 auto 16px auto',
//                   }}
//                 >
//                   🎁
//                 </div>
//                 <h3
//                   style={{
//                     fontSize: '20px',
//                     fontWeight: '600',
//                     color: '#111827',
//                     margin: '0 0 8px 0',
//                   }}
//                 >
//                   스마트 예산 관리
//                 </h3>
//                 <p
//                   style={{
//                     color: '#6b7280',
//                     margin: '0',
//                   }}
//                 >
//                   웨딩 예산을 효율적으로 계획하고 실시간으로 추적하세요
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React from 'react';
import { useUserStore } from '../store/useUserStore';
import JourneySimple from '../components/card/JourneySimple';

export default function Home() {
  const { isLoggedIn, user } = useUserStore();

  // 샘플 여정 데이터 (이미지와 동일하게)
  const journeyData = [
    {
      title: '웨딩 드레스 & 정장 준비',
      subtitle:
        '웨딩드레스, 정장, 신발, 속옷, 액세서리 등 신랑신부 의상을 준비하는 단계입니다.',
      badge: '2024.03',
      items: [
        { label: '웨딩드레스', completed: true },
        { label: '정장', completed: true },
        { label: '신발', completed: false },
        { label: '속옷', completed: false },
      ],
      theme: 'yellow' as const,
      status: 'in-progress' as const,
      progress: 60,
    },
    {
      title: '웨딩촬영 준비하기',
      subtitle:
        '스냅촬영, 본식촬영 스튜디오 예약 및 촬영 일정을 잡는 단계입니다.',
      badge: '2024.02',
      items: [
        { label: '스튜디오 예약', completed: true },
        { label: '촬영 일정', completed: false },
        { label: '메이크업', completed: false },
      ],
      theme: 'yellow' as const,
      status: 'in-progress' as const,
      progress: 33,
    },
    {
      title: '스드메 & 웨딩 준비',
      subtitle:
        '스튜디오, 드레스, 메이크업 예약 및 웨딩홀 계약을 진행하는 단계입니다.',
      badge: '2024.01',
      items: [
        { label: '웨딩홀', completed: true },
        { label: '스튜디오', completed: true },
        { label: '드레스', completed: true },
        { label: '메이크업', completed: false },
      ],
      theme: 'orange' as const,
      status: 'in-progress' as const,
      progress: 75,
    },
    {
      title: '신혼 여행지 정하기',
      subtitle:
        '허니문 여행지 선정, 항공편 예약, 숙소 예약 등을 준비하는 단계입니다.',
      badge: '2024.04',
      items: [
        { label: '여행지 선정', completed: false },
        { label: '항공편', completed: false },
        { label: '숙소', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '웨딩 인비테이션 제작',
      subtitle: '청첩장 디자인 선택, 인쇄, 발송 준비를 하는 단계입니다.',
      badge: '2024.02',
      items: [
        { label: '디자인 선택', completed: false },
        { label: '인쇄', completed: false },
        { label: '발송', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '웨딩 답례품 선정',
      subtitle: '하객들에게 드릴 답례품을 선정하고 주문하는 단계입니다.',
      badge: '2024.03',
      items: [
        { label: '답례품 선정', completed: false },
        { label: '주문', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '웨딩 플라워 & 부케',
      subtitle:
        '신부 부케, 웨딩홀 장식용 꽃, 부토니아 등을 준비하는 단계입니다.',
      badge: '2024.03',
      items: [
        { label: '신부 부케', completed: false },
        { label: '장식용 꽃', completed: false },
        { label: '부토니아', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '웨딩 헤어 & 메이크업',
      subtitle:
        '웨딩 당일 헤어스타일과 메이크업을 결정하고 리허설을 진행합니다.',
      badge: '2024.03',
      items: [
        { label: '헤어스타일', completed: false },
        { label: '메이크업', completed: false },
        { label: '리허설', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
    {
      title: '혼인신고',
      subtitle: '혼인신고서 작성 및 제출, 필요 서류 준비를 하는 단계입니다.',
      badge: '언제든',
      items: [
        { label: '서류 준비', completed: false },
        { label: '신고서 작성', completed: false },
        { label: '제출', completed: false },
      ],
      theme: 'blue' as const,
      status: 'upcoming' as const,
      progress: 0,
    },
  ];

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen bg-theme-bg">
        {/* 헤더 섹션 */}
        <div
          style={{
            background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
            padding: '48px 24px',
            marginBottom: '24px',
          }}
        >
          <div
            style={{
              maxWidth: '1142px',
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#fbbf24',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px auto',
                fontSize: '28px',
              }}
            >
              👋
            </div>
            <h1
              style={{
                fontSize: '28px',
                fontWeight: '700',
                color: '#111827',
                margin: '0 0 8px 0',
              }}
            >
              안녕하세요, {user.name}님! 👋
            </h1>
            <p
              style={{
                fontSize: '16px',
                color: '#6b7280',
                margin: '0 0 24px 0',
                lineHeight: '1.5',
              }}
            >
              결혼준비 여행을 시작하기 위해 웨딩 일정을 등록해 주세요
            </p>
            <button
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseOver={(e) =>
                ((e.target as HTMLButtonElement).style.backgroundColor =
                  '#2563eb')
              }
              onMouseOut={(e) =>
                ((e.target as HTMLButtonElement).style.backgroundColor =
                  '#3b82f6')
              }
            >
              웨딩 일정 등록하기 (웨딩 날짜만 입력해 주세요!)
            </button>
          </div>
        </div>

        {/* 메인 콘텐츠 */}
        <div
          style={{
            maxWidth: '1142px',
            margin: '0 auto',
            padding: '0 24px',
          }}
        >
          {/* 여정 리스트 헤더 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px',
            }}
          >
            <h2
              style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#111827',
                margin: '0',
              }}
            >
              결혼준비 여정
            </h2>
            <span
              style={{
                fontSize: '14px',
                color: '#6b7280',
              }}
            >
              총 9개
            </span>
          </div>

          {/* 여정 카드들 */}
          <div style={{ marginBottom: '48px' }}>
            {journeyData.map((journey, index) => (
              <JourneySimple
                key={index}
                index={index}
                title={journey.title}
                subtitle={journey.subtitle}
                badge={journey.badge}
                items={journey.items}
                theme={journey.theme}
                status={journey.status}
                progress={journey.progress}
              />
            ))}
          </div>

          {/* 페이지네이션 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '48px',
            }}
          >
            <button
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#e5e7eb',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6b7280',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              ←
            </button>
            <span
              style={{
                fontSize: '14px',
                color: '#6b7280',
              }}
            >
              1
            </span>
            <button
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#e5e7eb',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6b7280',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              →
            </button>
            <span
              style={{
                fontSize: '14px',
                color: '#6b7280',
                marginLeft: '16px',
              }}
            >
              2/3페이지
            </span>
          </div>
        </div>

        {/* 하단 섹션 */}
        <div
          style={{
            backgroundColor: 'white',
            padding: '64px 24px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              maxWidth: '1142px',
              margin: '0 auto',
            }}
          >
            <h2
              style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#111827',
                margin: '0 0 16px 0',
              }}
            >
              완벽한 웨딩을 위한 모든 것
            </h2>
            <p
              style={{
                fontSize: '16px',
                color: '#6b7280',
                margin: '0 0 48px 0',
              }}
            >
              체계적인 준비로 완벽한 결혼식을 만들어 보세요. 모든 단계를
              도와드립니다.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '32px',
                maxWidth: '800px',
                margin: '0 auto',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: '#dbeafe',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px auto',
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      backgroundColor: '#3b82f6',
                      borderRadius: '50%',
                    }}
                  ></div>
                </div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#111827',
                    margin: '0 0 8px 0',
                  }}
                >
                  체계적 관리
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    margin: '0',
                  }}
                >
                  모든 준비 과정을 단계별로
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: '#fce7f3',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px auto',
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      backgroundColor: '#ec4899',
                      borderRadius: '50%',
                    }}
                  ></div>
                </div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#111827',
                    margin: '0 0 8px 0',
                  }}
                >
                  맞춤 플래닝
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    margin: '0',
                  }}
                >
                  개인별 맞춤 계획 수립
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: '#fef2f2',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px auto',
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      backgroundColor: '#ef4444',
                      borderRadius: '50%',
                    }}
                  ></div>
                </div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#111827',
                    margin: '0 0 8px 0',
                  }}
                >
                  예산 관리
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    margin: '0',
                  }}
                >
                  스마트한 예산 계획
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: '#f0fdf4',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px auto',
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      backgroundColor: '#22c55e',
                      borderRadius: '50%',
                    }}
                  ></div>
                </div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#111827',
                    margin: '0 0 8px 0',
                  }}
                >
                  실시간 추적
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    margin: '0',
                  }}
                >
                  진행 상황 실시간 확인
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 로그인하지 않은 사용자용 페이지
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            혼문에 오신 것을 환영합니다 💕
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            완벽한 결혼준비를 위한 당신의 웨딩 플래너
          </p>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            혼문과 함께하는 완벽한 결혼준비
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                📅
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                체계적인 일정 관리
              </h3>
              <p className="text-gray-600">
                결혼 준비의 모든 단계를 체계적으로 관리하고 추적하세요
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                💕
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                맞춤형 체크리스트
              </h3>
              <p className="text-gray-600">
                개인의 스타일과 예산에 맞는 맞춤형 체크리스트를 제공합니다
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🎁
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                스마트 예산 관리
              </h3>
              <p className="text-gray-600">
                웨딩 예산을 효율적으로 계획하고 실시간으로 추적하세요
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}