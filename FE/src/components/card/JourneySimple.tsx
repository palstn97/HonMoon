// // src/components/card/JourneySimple.tsx
// export default function JourneySimple() {
//   return (
//     <div
//       className="
//         w-full max-w-[1142px]
//     bg-yellow-100
//     border border-yellow-300
//     rounded-xl !rounded-[12px]   /* ✅ 강제 라운드 */
//     overflow-hidden              /* ✅ 안쪽 내용도 라운드에 맞게 잘리도록 */
//     p-6 flex flex-col gap-4
//       "
//     >
//       {/* 헤더 */}
//       <div className="w-full flex justify-between items-start">
//         <div className="flex flex-col">
//           <h3 className="text-amber-900 text-lg font-bold leading-7 m-0">
//             웨딩 컨셉 &amp; 예산 설정
//           </h3>
//           <p className="text-gray-600 text-sm leading-5 m-0">
//             웨딩 스타일 결정 및 전체 예산 계획
//           </p>
//         </div>

//         <p className="m-0 px-3 py-1 rounded-full text-amber-900 text-xs font-medium leading-none">
//           2024년 1월
//         </p>
//       </div>

//       {/* 체크리스트 */}
//       <ul className="w-full grid grid-cols-4 list-none"> {/* ✅ 기본 점 제거 */}
//         {["컨셉 결정 완료", "예산 배분 완료", "기본 계획 수립"].map((label) => (
//           <li key={label} className="flex items-center gap-2">
//             <span className="w-2 h-2 rounded-full bg-green-500" />
//             <p className="m-0 text-gray-700 text-sm">{label}</p>
//           </li>
//         ))}

//         {/* 마지막 칸은 완전히 비워둠 */}
//         <li />
//       </ul>
//     </div>
//   );
// }
// export default function JourneySimple() {
//   return (
//     <div className="w-full max-w-4xl bg-yellow-50 border border-yellow-200 rounded-lg p-6 shadow-sm">
//       {/* 헤더 */}
//       <div className="w-full flex justify-between items-start mb-6">
//         <div className="flex flex-col">
//           <h3 className="text-gray-800 text-xl font-semibold mb-1">
//             웨딩 컨셉 & 예산 설정
//           </h3>
//           <p className="text-gray-600 text-sm">
//             웨딩 스타일 결정 및 전체 예산 계획
//           </p>
//         </div>

//         <span className="text-gray-700 text-sm font-medium">
//           2024년 1월
//         </span>
//       </div>

//       {/* 체크리스트 - 3개 항목을 균등하게 배치 */}
//       <div className="w-full flex justify-between items-center">
//         {["컨셉 결정 완료", "예산 배분 완료", "기본 계획 수립"].map((label) => (
//           <div key={label} className="flex items-center gap-2">
//             <div className="w-2 h-2 rounded-full bg-green-500"></div>
//             <span className="text-gray-700 text-sm whitespace-nowrap">{label}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
export default function JourneySimple() {
  return (
    <div 
      style={{
        width: '100%',
        maxWidth: '1142px',
        backgroundColor: '#fefce8', // yellow-50
        border: '1px solid #d1d5db', // gray-300
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}
    >
      {/* 헤더 */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ 
            color: '#000000', 
            fontSize: '18px', 
            fontWeight: '600', 
            marginBottom: '8px',
            margin: '0 0 8px 0'
          }}>
            웨딩 컨셉 & 예산 설정
          </h3>
          <p style={{ 
            color: '#6b7280', 
            fontSize: '14px',
            margin: '0 0 16px 0'
          }}>
            웨딩 스타일 결정 및 전체 예산 계획
          </p>
        </div>

        <span style={{ 
          color: '#000000', 
          fontSize: '14px'
        }}>
          2024년 1월
        </span>
      </div>

      {/* 구분선 */}
      <hr style={{ 
        border: 'none',
        borderTop: '1px solid #d1d5db',
        margin: '0 0 16px 0'
      }} />

      {/* 체크리스트 */}
      <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '32px' }}>
        {["컨셉 결정 완료", "예산 배분 완료", "기본 계획 수립"].map((label, index) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#10b981' // green-500
            }}></div>
            <span style={{ color: '#000000', fontSize: '14px' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}