// // src/pages/Home.tsx
// import { useEffect, useRef, useState, useCallback } from 'react';
// import { useUserStore } from '../store/useUserStore';
// import { useJourneyStore } from '../store/useJourneyStore';
// import JourneySimple from '../components/card/JourneySimple';
// import JourneyForm from '../components/card/JourneyForm';

// export default function Home() {
//   const { isLoggedIn, user } = useUserStore();
//   const { getSortedJourneys, addJourney, deleteJourney } = useJourneyStore();

//   const sortedJourneys = getSortedJourneys();

//   // 폼 모달
//   const [isFormOpen, setIsFormOpen] = useState(false);

//   const handleAddJourneyOpen = () => setIsFormOpen(true);
//   const handleFormCancel = () => setIsFormOpen(false);
//   const handleFormSubmit = (
//     data: Parameters<typeof addJourney>[0] // Omit<Journey, 'id'|'createdAt'|'updatedAt'>
//   ) => {
//     addJourney(data);
//     setIsFormOpen(false);
//   };

//   // ─────────── Hero Slider ───────────
//   const heroImages = [
//     '/coupleImg/couple_img_1.jpg',
//     '/coupleImg/couple_img_2.jpg',
//     '/coupleImg/couple_img_3.jpg',
//     '/coupleImg/couple_img_4.jpg',
//   ];

//   const [index, setIndex] = useState(0);
//   const [isHover, setIsHover] = useState(false);
//   const heroRef = useRef<HTMLDivElement | null>(null);
//   const intervalRef = useRef<number | null>(null);
//   const DURATION = 3500;

//   const go = useCallback((to: number) => {
//     setIndex((to + heroImages.length) % heroImages.length);
//   }, [heroImages.length]);

//   const next = useCallback(() => go(index + 1), [go, index]);
//   const prev = useCallback(() => go(index - 1), [go, index]);

//   useEffect(() => {
//     const el = heroRef.current;
//     let visible = true;

//     const start = () => {
//       if (intervalRef.current) return;
//       intervalRef.current = window.setInterval(() => {
//         if (!isHover && visible) setIndex((v) => (v + 1) % heroImages.length);
//       }, DURATION);
//     };
//     const stop = () => {
//       if (intervalRef.current) {
//         window.clearInterval(intervalRef.current);
//         intervalRef.current = null;
//       }
//     };

//     const io =
//       el &&
//       new IntersectionObserver(
//         ([entry]) => {
//           visible = entry.isIntersecting;
//           if (visible) start();
//           else stop();
//         },
//         { threshold: 0.3 }
//       );

//     if (el && io) io.observe(el);
//     start();

//     return () => {
//       stop();
//       if (el && io) io.disconnect();
//     };
//   }, [isHover, heroImages.length]);

//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === 'ArrowRight') next();
//       if (e.key === 'ArrowLeft') prev();
//     };
//     window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, [next, prev]); // next, prev 의존성 추가

//   if (isLoggedIn && user) {
//     return (
//       <div className="min-h-screen bg-theme-bg">
//         <div style={{ padding: '32px 24px', marginBottom: '24px' }}>
//           <div style={{ maxWidth: '1142px', margin: '0 auto' }}>
//             <div
//               ref={heroRef}
//               onMouseEnter={() => setIsHover(true)}
//               onMouseLeave={() => setIsHover(false)}
//               style={{
//                 position: 'relative',
//                 height: '450px',
//                 borderRadius: '12px',
//                 overflow: 'hidden',
//                 background:
//                   'linear-gradient(135deg, #f59e0b 0%, #fde68a 100%)',
//                 isolation: 'isolate',
//               }}
//               aria-roledescription="carousel"
//               aria-label="커플 사진 슬라이드"
//             >
//               {/* 트랙 */}
//               <div
//                 style={{
//                   position: 'relative',
//                   height: '100%',
//                   overflow: 'hidden',
//                 }}
//               >
//                 <div
//                   style={{
//                     display: 'flex',
//                     width: `${heroImages.length * 100}%`,
//                     height: '100%',
//                     transform: `translateX(-${
//                       (index * 100) / heroImages.length
//                     }%)`,
//                     transition: 'transform .6s cubic-bezier(0.22,1,0.36,1)',
//                   }}
//                 >
//                   {heroImages.map((src, i) => (
//                     <div
//                       key={src + i}
//                       style={{
//                         width: `${100 / heroImages.length}%`,
//                         height: '100%',
//                         position: 'relative',
//                         flexShrink: 0,
//                       }}
//                       aria-hidden={index !== i}
//                     >
//                       <img
//                         src={src}
//                         alt={`커플 사진 ${i + 1}`}
//                         loading={i === 0 ? 'eager' : 'lazy'}
//                         style={{
//                           width: '100%',
//                           height: '100%',
//                           objectFit: 'cover',
//                           display: 'block',
//                           filter: 'brightness(0.95) contrast(1.05)',
//                         }}
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 {/* 스크림 */}
//                 <div
//                   aria-hidden
//                   style={{
//                     position: 'absolute',
//                     inset: 0,
//                     background:
//                       'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 55%, rgba(0,0,0,0) 100%)',
//                   }}
//                 />

//                 {/* 텍스트 + CTA */}
//                 <div
//                   style={{
//                     position: 'absolute',
//                     inset: 0,
//                     display: 'flex',
//                     alignItems: 'flex-end',
//                     justifyContent: 'flex-start',
//                     padding: '32px 36px 40px',
//                   }}
//                 >
//                   <div
//                     style={{
//                       maxWidth: 720,
//                       color: '#fff',
//                       padding: '16px 20px',
//                     }}
//                   >
//                     <h1
//                       style={{
//                         fontSize: 28,
//                         lineHeight: 1.25,
//                         fontWeight: 800,
//                         margin: '0 0 8px 0',
//                         textShadow: '0 1px 2px rgba(0,0,0,.45)',
//                       }}
//                     >
//                       안녕하세요, {user.name}님!
//                     </h1>
//                     <p
//                       style={{
//                         fontSize: 15,
//                         margin: '0 0 14px 0',
//                         opacity: 0.9,
//                         textShadow: '0 1px 2px rgba(0,0,0,.35)',
//                       }}
//                     >
//                       결혼준비 여행을 시작하기 위해 웨딩 일정을 등록해 주세요
//                     </p>

//                     <div
//                       style={{
//                         display: 'flex',
//                         gap: 10,
//                         alignItems: 'center',
//                         flexWrap: 'wrap',
//                       }}
//                     >
//                       <button
//                         onClick={handleAddJourneyOpen}
//                         style={{
//                           padding: '10px 14px',
//                           borderRadius: 9999,
//                           background: 'rgba(255,255,255,.96)',
//                           color: '#111827',
//                           border: '1px solid rgba(17,24,39,.06)',
//                           fontSize: 14,
//                           fontWeight: 700,
//                           letterSpacing: '.2px',
//                           cursor: 'pointer',
//                           transition:
//                             'transform .15s ease, box-shadow .15s ease, background .15s',
//                           boxShadow: '0 10px 20px rgba(0,0,0,.18)',
//                         }}
//                         onMouseOver={(e) => {
//                           e.currentTarget.style.transform = 'translateY(-1px)';
//                           e.currentTarget.style.background = '#fff';
//                         }}
//                         onMouseOut={(e) => {
//                           e.currentTarget.style.transform = 'translateY(0)';
//                           e.currentTarget.style.background =
//                             'rgba(255,255,255,.96)';
//                         }}
//                       >
//                         웨딩 일정 등록하기 →
//                       </button>

//                       <button
//                         style={{
//                           padding: '8px 10px',
//                           borderRadius: 9999,
//                           background: 'rgba(255,255,255,.12)',
//                           color: '#fff',
//                           border: '1px solid rgba(255,255,255,.25)',
//                           fontSize: 13,
//                           fontWeight: 600,
//                           cursor: 'pointer',
//                           transition: 'background .15s ease',
//                         }}
//                         onMouseOver={(e) =>
//                           (e.currentTarget.style.background =
//                             'rgba(255,255,255,.18)')
//                         }
//                         onMouseOut={(e) =>
//                           (e.currentTarget.style.background =
//                             'rgba(255,255,255,.12)')
//                         }
//                       >
//                         나중에 볼게요
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* 좌우 네비게이션 */}
//               <button
//                 aria-label="이전 사진"
//                 onClick={prev}
//                 style={{
//                   position: 'absolute',
//                   left: 12,
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   width: 44,
//                   height: 44,
//                   color: '#1f2937',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   cursor: 'pointer',
//                   backdropFilter: 'blur(4px)',
//                   border: 'none',
//                   background: 'rgba(255, 255, 255, 0.2)',
//                   borderRadius: '50%',
//                   fontSize: '24px',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 ‹
//               </button>
//               <button
//                 aria-label="다음 사진"
//                 onClick={next}
//                 style={{
//                   position: 'absolute',
//                   right: 12,
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   width: 44,
//                   height: 44,
//                   color: '#1f2937',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   cursor: 'pointer',
//                   backdropFilter: 'blur(4px)',
//                   border: 'none',
//                   background: 'rgba(255, 255, 255, 0.2)',
//                   borderRadius: '50%',
//                   fontSize: '24px',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 ›
//               </button>

//               {/* 인디케이터 */}
//               <div
//                 role="tablist"
//                 aria-label="슬라이드 인디케이터"
//                 style={{
//                   position: 'absolute',
//                   left: 0,
//                   right: 0,
//                   bottom: 14,
//                   display: 'flex',
//                   justifyContent: 'center',
//                   gap: 8,
//                 }}
//               >
//                 {heroImages.map((_, i) => (
//                   <button
//                     key={i}
//                     role="tab"
//                     aria-selected={index === i}
//                     aria-label={`${i + 1}번 슬라이드로 이동`}
//                     onClick={() => go(i)}
//                     style={{
//                       width: index === i ? 26 : 10,
//                       height: 10,
//                       borderRadius: 999,
//                       border: '1px solid rgba(255,255,255,.7)',
//                       background:
//                         index === i
//                           ? 'rgba(255,255,255,.95)'
//                           : 'rgba(255,255,255,.6)',
//                       transition: 'width .25s ease, background .2s ease',
//                       cursor: 'pointer',
//                       backdropFilter: 'blur(2px)',
//                     }}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* 메인 콘텐츠 */}
//         <div style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}>
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               marginBottom: '24px',
//             }}
//           >
//             <h2
//               style={{
//                 fontSize: '20px',
//                 fontWeight: 600,
//                 color: '#111827',
//                 margin: 0,
//               }}
//             >
//               결혼준비 여정
//             </h2>
//             <span style={{ fontSize: '14px', color: '#6b7280' }}>
//               총 {sortedJourneys.length}개
//             </span>
//           </div>

//           <div style={{ marginBottom: '48px' }}>
//             {sortedJourneys.map((j, i) => (
//               <div
//                 key={j.id}
//                 style={{
//                   position: 'relative',
//                   marginBottom: 12,
//                 }}
//               >
//                 <JourneySimple
//                   index={i}
//                   title={j.title}
//                   subtitle={j.subtitle}
//                   badge={j.badge}
//                   items={j.items}
//                   theme={j.theme}
//                   status={j.status === "done" ? "completed" : j.status}
//                   progress={j.progress}
//                 />
//                 {/* 삭제 버튼 */}
//                 <div className="mt-2 flex justify-end">
//                   <button
//                     onClick={() => deleteJourney(j.id)}
//                     className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
//                   >
//                     삭제
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* 더미 페이징 */}
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'center',
//               alignItems: 'center',
//               gap: '16px',
//               marginBottom: '48px',
//             }}
//           >
//             <button
//               style={{
//                 width: '32px',
//                 height: '32px',
//                 borderRadius: '50%',
//                 backgroundColor: '#e5e7eb',
//                 border: 'none',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 color: '#6b7280',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//               }}
//             >
//               ←
//             </button>
//             <span style={{ fontSize: '14px', color: '#6b7280' }}>1</span>
//             <button
//               style={{
//                 width: '32px',
//                 height: '32px',
//                 borderRadius: '50%',
//                 backgroundColor: '#e5e7eb',
//                 border: 'none',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 color: '#6b7280',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//               }}
//             >
//               →
//             </button>
//             <span
//               style={{ fontSize: '14px', color: '#6b7280', marginLeft: 16 }}
//             >
//               2/3페이지
//             </span>
//           </div>
//         </div>

//         {/* 일정 등록 폼 모달 */}
//         {isFormOpen && (
//           <JourneyForm onSubmit={handleFormSubmit} onCancel={handleFormCancel} />
//         )}
//       </div>
//     );
//   }

//   // 로그인 X 화면 (기존)
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
//       <div className="container mx-auto px-6 py-16">
//         <div className="text-center mb-16">
//           <h1 className="text-5xl font-bold text-gray-900 mb-6">
//             혼문에 오신 것을 환영합니다
//           </h1>
//           <p className="text-xl text-gray-600 mb-8">
//             완벽한 결혼준비를 위한 당신의 웨딩 플래너
//           </p>
//         </div>

//         <div className="mt-20 text-center">
//           <h2 className="text-3xl font-bold text-gray-900 mb-12">
//             혼문과 함께하는 완벽한 결혼준비
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//             <div className="bg-white rounded-2xl p-8 shadow-lg">
//               <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
//                 📅
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                 체계적인 일정 관리
//               </h3>
//               <p className="text-gray-600">
//                 결혼 준비의 모든 단계를 체계적으로 관리하고 추적하세요
//               </p>
//             </div>

//             <div className="bg-white rounded-2xl p-8 shadow-lg">
//               <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
//                 💕
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                 맞춤형 체크리스트
//               </h3>
//               <p className="text-gray-600">
//                 개인의 스타일과 예산에 맞는 맞춤형 체크리스트를 제공합니다
//               </p>
//             </div>

//             <div className="bg-white rounded-2xl p-8 shadow-lg">
//               <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
//                 🎁
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                 스마트 예산 관리
//               </h3>
//               <p className="text-gray-600">
//                 웨딩 예산을 효율적으로 계획하고 실시간으로 추적하세요
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // src/pages/Home.tsx
// import { useEffect, useRef, useState, useCallback } from 'react';
// import { useUserStore } from '../store/useUserStore';
// import { useJourneyStore } from '../store/useJourneyStore';
// import JourneySimple from '../components/card/JourneySimple';
// import JourneyForm from '../components/card/JourneyForm';

// export default function Home() {
//   const { isLoggedIn, user } = useUserStore();
//   const { getSortedJourneys, addJourney, deleteJourney } = useJourneyStore();

//   const sortedJourneys = getSortedJourneys();

//   // 폼 모달
//   const [isFormOpen, setIsFormOpen] = useState(false);

//   const handleAddJourneyOpen = () => setIsFormOpen(true);
//   const handleFormCancel = () => setIsFormOpen(false);
//   const handleFormSubmit = (
//     data: Parameters<typeof addJourney>[0] // Omit<Journey, 'id'|'createdAt'|'updatedAt'>
//   ) => {
//     addJourney(data);
//     setIsFormOpen(false);
//   };

//   // ─────────── Hero Slider ───────────
//   const heroImages = [
//     '/coupleImg/couple_img_1.jpg',
//     '/coupleImg/couple_img_2.jpg',
//     '/coupleImg/couple_img_3.jpg',
//     '/coupleImg/couple_img_4.jpg',
//   ];

//   const [index, setIndex] = useState(0);
//   const [isHover, setIsHover] = useState(false);
//   const heroRef = useRef<HTMLDivElement | null>(null);
//   const intervalRef = useRef<number | null>(null);
//   const DURATION = 3500;

//   const go = useCallback((to: number) => {
//     setIndex((to + heroImages.length) % heroImages.length);
//   }, [heroImages.length]);

//   const next = useCallback(() => go(index + 1), [go, index]);
//   const prev = useCallback(() => go(index - 1), [go, index]);

//   useEffect(() => {
//     const el = heroRef.current;
//     let visible = true;

//     const start = () => {
//       if (intervalRef.current) return;
//       intervalRef.current = window.setInterval(() => {
//         if (!isHover && visible) setIndex((v) => (v + 1) % heroImages.length);
//       }, DURATION);
//     };
//     const stop = () => {
//       if (intervalRef.current) {
//         window.clearInterval(intervalRef.current);
//         intervalRef.current = null;
//       }
//     };

//     const io =
//       el &&
//       new IntersectionObserver(
//         ([entry]) => {
//           visible = entry.isIntersecting;
//           if (visible) start();
//           else stop();
//         },
//         { threshold: 0.3 }
//       );

//     if (el && io) io.observe(el);
//     start();

//     return () => {
//       stop();
//       if (el && io) io.disconnect();
//     };
//   }, [isHover, heroImages.length]);

//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === 'ArrowRight') next();
//       if (e.key === 'ArrowLeft') prev();
//     };
//     window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, [next, prev]); // next, prev 의존성 추가

//   if (isLoggedIn && user) {
//     return (
//       <div className="min-h-screen bg-theme-bg">
//         <div style={{ padding: '32px 24px', marginBottom: '24px' }}>
//           <div style={{ maxWidth: '1142px', margin: '0 auto' }}>
//             <div
//               ref={heroRef}
//               onMouseEnter={() => setIsHover(true)}
//               onMouseLeave={() => setIsHover(false)}
//               style={{
//                 position: 'relative',
//                 height: '450px',
//                 borderRadius: '12px',
//                 overflow: 'hidden',
//                 background:
//                   'linear-gradient(135deg, #f59e0b 0%, #fde68a 100%)',
//                 isolation: 'isolate',
//               }}
//               aria-roledescription="carousel"
//               aria-label="커플 사진 슬라이드"
//             >
//               {/* 트랙 */}
//               <div
//                 style={{
//                   position: 'relative',
//                   height: '100%',
//                   overflow: 'hidden',
//                 }}
//               >
//                 <div
//                   style={{
//                     display: 'flex',
//                     width: `${heroImages.length * 100}%`,
//                     height: '100%',
//                     transform: `translateX(-${
//                       (index * 100) / heroImages.length
//                     }%)`,
//                     transition: 'transform .6s cubic-bezier(0.22,1,0.36,1)',
//                   }}
//                 >
//                   {heroImages.map((src, i) => (
//                     <div
//                       key={src + i}
//                       style={{
//                         width: `${100 / heroImages.length}%`,
//                         height: '100%',
//                         position: 'relative',
//                         flexShrink: 0,
//                       }}
//                       aria-hidden={index !== i}
//                     >
//                       <img
//                         src={src}
//                         alt={`커플 사진 ${i + 1}`}
//                         loading={i === 0 ? 'eager' : 'lazy'}
//                         style={{
//                           width: '100%',
//                           height: '100%',
//                           objectFit: 'cover',
//                           display: 'block',
//                           filter: 'brightness(0.95) contrast(1.05)',
//                         }}
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 {/* 스크림 */}
//                 <div
//                   aria-hidden
//                   style={{
//                     position: 'absolute',
//                     inset: 0,
//                     background:
//                       'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 55%, rgba(0,0,0,0) 100%)',
//                   }}
//                 />

//                 {/* 텍스트 + CTA */}
//                 <div
//                   style={{
//                     position: 'absolute',
//                     inset: 0,
//                     display: 'flex',
//                     alignItems: 'flex-end',
//                     justifyContent: 'flex-start',
//                     padding: '32px 36px 40px',
//                   }}
//                 >
//                   <div
//                     style={{
//                       maxWidth: 720,
//                       color: '#fff',
//                       padding: '16px 20px',
//                     }}
//                   >
//                     <h1
//                       style={{
//                         fontSize: 28,
//                         lineHeight: 1.25,
//                         fontWeight: 800,
//                         margin: '0 0 8px 0',
//                         textShadow: '0 1px 2px rgba(0,0,0,.45)',
//                       }}
//                     >
//                       안녕하세요, {user.name}님!
//                     </h1>
//                     <p
//                       style={{
//                         fontSize: 15,
//                         margin: '0 0 14px 0',
//                         opacity: 0.9,
//                         textShadow: '0 1px 2px rgba(0,0,0,.35)',
//                       }}
//                     >
//                       결혼준비 여행을 시작하기 위해 웨딩 일정을 등록해 주세요
//                     </p>

//                     <div
//                       style={{
//                         display: 'flex',
//                         gap: 10,
//                         alignItems: 'center',
//                         flexWrap: 'wrap',
//                       }}
//                     >
//                       <button
//                         onClick={handleAddJourneyOpen}
//                         style={{
//                           padding: '10px 14px',
//                           borderRadius: 9999,
//                           background: 'rgba(255,255,255,.96)',
//                           color: '#111827',
//                           border: '1px solid rgba(17,24,39,.06)',
//                           fontSize: 14,
//                           fontWeight: 700,
//                           letterSpacing: '.2px',
//                           cursor: 'pointer',
//                           transition:
//                             'transform .15s ease, box-shadow .15s ease, background .15s',
//                           boxShadow: '0 10px 20px rgba(0,0,0,.18)',
//                         }}
//                         onMouseOver={(e) => {
//                           e.currentTarget.style.transform = 'translateY(-1px)';
//                           e.currentTarget.style.background = '#fff';
//                         }}
//                         onMouseOut={(e) => {
//                           e.currentTarget.style.transform = 'translateY(0)';
//                           e.currentTarget.style.background =
//                             'rgba(255,255,255,.96)';
//                         }}
//                       >
//                         웨딩 일정 등록하기 →
//                       </button>

//                       <button
//                         style={{
//                           padding: '8px 10px',
//                           borderRadius: 9999,
//                           background: 'rgba(255,255,255,.12)',
//                           color: '#fff',
//                           border: '1px solid rgba(255,255,255,.25)',
//                           fontSize: 13,
//                           fontWeight: 600,
//                           cursor: 'pointer',
//                           transition: 'background .15s ease',
//                         }}
//                         onMouseOver={(e) =>
//                           (e.currentTarget.style.background =
//                             'rgba(255,255,255,.18)')
//                         }
//                         onMouseOut={(e) =>
//                           (e.currentTarget.style.background =
//                             'rgba(255,255,255,.12)')
//                         }
//                       >
//                         나중에 볼게요
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* 좌우 네비게이션 */}
//               <button
//                 aria-label="이전 사진"
//                 onClick={prev}
//                 style={{
//                   position: 'absolute',
//                   left: 12,
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   width: 44,
//                   height: 44,
//                   color: '#1f2937',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   cursor: 'pointer',
//                   backdropFilter: 'blur(4px)',
//                   border: 'none',
//                   background: 'rgba(255, 255, 255, 0.2)',
//                   borderRadius: '50%',
//                   fontSize: '24px',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 ‹
//               </button>
//               <button
//                 aria-label="다음 사진"
//                 onClick={next}
//                 style={{
//                   position: 'absolute',
//                   right: 12,
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   width: 44,
//                   height: 44,
//                   color: '#1f2937',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   cursor: 'pointer',
//                   backdropFilter: 'blur(4px)',
//                   border: 'none',
//                   background: 'rgba(255, 255, 255, 0.2)',
//                   borderRadius: '50%',
//                   fontSize: '24px',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 ›
//               </button>

//               {/* 인디케이터 */}
//               <div
//                 role="tablist"
//                 aria-label="슬라이드 인디케이터"
//                 style={{
//                   position: 'absolute',
//                   left: 0,
//                   right: 0,
//                   bottom: 14,
//                   display: 'flex',
//                   justifyContent: 'center',
//                   gap: 8,
//                 }}
//               >
//                 {heroImages.map((_, i) => (
//                   <button
//                     key={i}
//                     role="tab"
//                     aria-selected={index === i}
//                     aria-label={`${i + 1}번 슬라이드로 이동`}
//                     onClick={() => go(i)}
//                     style={{
//                       width: index === i ? 26 : 10,
//                       height: 10,
//                       borderRadius: 999,
//                       border: '1px solid rgba(255,255,255,.7)',
//                       background:
//                         index === i
//                           ? 'rgba(255,255,255,.95)'
//                           : 'rgba(255,255,255,.6)',
//                       transition: 'width .25s ease, background .2s ease',
//                       cursor: 'pointer',
//                       backdropFilter: 'blur(2px)',
//                     }}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* 메인 콘텐츠 */}
//         <div style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}>
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               marginBottom: '24px',
//             }}
//           >
//             <h2
//               style={{
//                 fontSize: '20px',
//                 fontWeight: 600,
//                 color: '#111827',
//                 margin: 0,
//               }}
//             >
//               결혼준비 여정
//             </h2>
//             <span style={{ fontSize: '14px', color: '#6b7280' }}>
//               총 {sortedJourneys.length}개
//             </span>
//           </div>

//           <div style={{ marginBottom: '48px' }}>
//             {sortedJourneys.map((j, i) => (
//               <div
//                 key={j.id}
//                 style={{
//                   position: 'relative',
//                   marginBottom: 12,
//                 }}
//               >
//                 <JourneySimple
//                   index={i}
//                   title={j.title}
//                   subtitle={j.subtitle}
//                   badge={j.badge}
//                   items={j.items}
//                   theme={j.theme}
//                   status={j.status === "done" ? "completed" : j.status}
//                   progress={j.progress}
//                 />
//                 {/* 삭제 버튼 */}
//                 <div className="mt-2 flex justify-end">
//                   <button
//                     onClick={() => deleteJourney(j.id)}
//                     className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
//                   >
//                     삭제
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* 더미 페이징 */}
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'center',
//               alignItems: 'center',
//               gap: '16px',
//               marginBottom: '48px',
//             }}
//           >
//             <button
//               style={{
//                 width: '32px',
//                 height: '32px',
//                 borderRadius: '50%',
//                 backgroundColor: '#e5e7eb',
//                 border: 'none',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 color: '#6b7280',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//               }}
//             >
//               ←
//             </button>
//             <span style={{ fontSize: '14px', color: '#6b7280' }}>1</span>
//             <button
//               style={{
//                 width: '32px',
//                 height: '32px',
//                 borderRadius: '50%',
//                 backgroundColor: '#e5e7eb',
//                 border: 'none',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 color: '#6b7280',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//               }}
//             >
//               →
//             </button>
//             <span
//               style={{ fontSize: '14px', color: '#6b7280', marginLeft: 16 }}
//             >
//               2/3페이지
//             </span>
//           </div>
//         </div>

//         {/* 일정 등록 폼 모달 */}
//         {isFormOpen && (
//           <JourneyForm onSubmit={handleFormSubmit} onCancel={handleFormCancel} />
//         )}
//       </div>
//     );
//   }

//   // 로그인 X 화면 (기존)
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
//       <div className="container mx-auto px-6 py-16">
//         <div className="text-center mb-16">
//           <h1 className="text-5xl font-bold text-gray-900 mb-6">
//             혼문에 오신 것을 환영합니다
//           </h1>
//           <p className="text-xl text-gray-600 mb-8">
//             완벽한 결혼준비를 위한 당신의 웨딩 플래너
//           </p>
//         </div>

//         <div className="mt-20 text-center">
//           <h2 className="text-3xl font-bold text-gray-900 mb-12">
//             혼문과 함께하는 완벽한 결혼준비
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//             <div className="bg-white rounded-2xl p-8 shadow-lg">
//               <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
//                 📅
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                 체계적인 일정 관리
//               </h3>
//               <p className="text-gray-600">
//                 결혼 준비의 모든 단계를 체계적으로 관리하고 추적하세요
//               </p>
//             </div>

//             <div className="bg-white rounded-2xl p-8 shadow-lg">
//               <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
//                 💕
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                 맞춤형 체크리스트
//               </h3>
//               <p className="text-gray-600">
//                 개인의 스타일과 예산에 맞는 맞춤형 체크리스트를 제공합니다
//               </p>
//             </div>

//             <div className="bg-white rounded-2xl p-8 shadow-lg">
//               <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
//                 🎁
//               </div>
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                 스마트 예산 관리
//               </h3>
//               <p className="text-gray-600">
//                 웨딩 예산을 효율적으로 계획하고 실시간으로 추적하세요
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useUserStore } from '../store/useUserStore';
import { useJourneyStore } from '../store/useJourneyStore';
import { useChecklistStore } from '../store/useChecklistStore';
import JourneySimple from '../components/card/JourneySimple';
import JourneyForm from '../components/card/JourneyForm';

export default function Home() {
  const { isLoggedIn, user } = useUserStore();
  const { getSortedJourneys, addJourney, deleteJourney } = useJourneyStore();
  const {
    items: checklistItems,
    fetchItems,
    isLoading,
    error,
    setCoupleId,
  } = useChecklistStore();

  const sortedJourneys = getSortedJourneys();

  // 폼 모달
  const [isFormOpen, setIsFormOpen] = useState(false);
  const handleAddJourneyOpen = () => setIsFormOpen(true);
  const handleFormCancel = () => setIsFormOpen(false);
  const handleFormSubmit = (data: Parameters<typeof addJourney>[0]) => {
    addJourney(data);
    setIsFormOpen(false);
  };

  // 컴포넌트 마운트 시 커플 ID 설정 및 체크리스트 데이터 로드
  useEffect(() => {
    if (isLoggedIn && user) {
      const coupleId = user.coupleId || 1; // 실제로는 user.coupleId 사용
      console.log('커플 ID 설정 및 체크리스트 로드:', coupleId);
      console.log('User 정보:', user);

      setCoupleId(coupleId);
      fetchItems();
    }
  }, [isLoggedIn, user, setCoupleId, fetchItems]);

  // ✅ 체크리스트 전부(완료 여부 무관) 카테고리별 그룹화
  const checklistsByCategory = useMemo(() => {
    if (!checklistItems || checklistItems.length === 0) return {};
    const grouped: { [key: string]: typeof checklistItems } = {};
    checklistItems.forEach((item) => {
      const category = item.categoryName || '기타';
      if (!grouped[category]) grouped[category] = [];
      grouped[category].push(item);
    });
    return grouped;
  }, [checklistItems]);

  // 카테고리별 진행률 계산
  const getCategoryProgress = (category: string) => {
    const list = checklistItems || [];
    const categoryItems = list.filter(
      (item) => (item.categoryName || '기타') === category,
    );
    const completedCount = categoryItems.filter(
      (item) => item.isCompleted,
    ).length;
    return categoryItems.length > 0
      ? Math.round((completedCount / categoryItems.length) * 100)
      : 0;
  };

  // 카테고리별 상태 계산
  const getCategoryStatus = (category: string) => {
    const progress = getCategoryProgress(category);
    if (progress === 100) return 'completed' as const;
    if (progress > 0) return 'in-progress' as const;
    return 'upcoming' as const;
  };
  // 카테고리별 색상 테마 매핑
  const getCategoryTheme = (
    category: string,
  ): 'yellow' | 'orange' | 'blue' | 'green' => {
    const themes: { [key: string]: 'yellow' | 'orange' | 'blue' | 'green' } = {
      웨딩홀: 'orange',
      스튜디오: 'blue',
      드레스: 'yellow',
      메이크업: 'yellow',
      허니문: 'green',
      신혼여행: 'green',
      기타: 'blue',
    };
    return themes[category] || 'blue';
  };

  // 날짜 포맷팅 함수
  const formatDate = (dateString?: string) => {
    if (!dateString) return new Date().toISOString().slice(0, 7); // YYYY-MM
    return dateString.slice(0, 7);
  };

  // ─────────── Hero Slider ───────────
  const heroImages = [
    '/coupleImg/couple_img_1.jpg',
    '/coupleImg/couple_img_2.jpg',
    '/coupleImg/couple_img_3.jpg',
    '/coupleImg/couple_img_4.jpg',
  ];
  const [index, setIndex] = useState(0);
  const [isHover, setIsHover] = useState(false);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const DURATION = 3500;

  const go = useCallback(
    (to: number) => {
      setIndex((to + heroImages.length) % heroImages.length);
    },
    [heroImages.length],
  );

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    const el = heroRef.current;
    let visible = true;

    const start = () => {
      if (intervalRef.current) return;
      intervalRef.current = window.setInterval(() => {
        if (!isHover && visible) setIndex((v) => (v + 1) % heroImages.length);
      }, DURATION);
    };
    const stop = () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    const io =
      el &&
      new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) start();
          else stop();
        },
        { threshold: 0.3 },
      );

    if (el && io) io.observe(el);
    start();

    return () => {
      stop();
      if (el && io) io.disconnect();
    };
  }, [isHover, heroImages.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen bg-theme-bg">
        <div style={{ padding: '32px 24px', marginBottom: '24px' }}>
          <div style={{ maxWidth: '1142px', margin: '0 auto' }}>
            <div
              ref={heroRef}
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
              style={{
                position: 'relative',
                height: '450px',
                borderRadius: '12px',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #f59e0b 0%, #fde68a 100%)',
                isolation: 'isolate',
              }}
              aria-roledescription="carousel"
              aria-label="커플 사진 슬라이드"
            >
              {/* 트랙 */}
              <div
                style={{
                  position: 'relative',
                  height: '100%',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    width: `${heroImages.length * 100}%`,
                    height: '100%',
                    transform: `translateX(-${
                      (index * 100) / heroImages.length
                    }%)`,
                    transition: 'transform .6s cubic-bezier(0.22,1,0.36,1)',
                  }}
                >
                  {heroImages.map((src, i) => (
                    <div
                      key={src + i}
                      style={{
                        width: `${100 / heroImages.length}%`,
                        height: '100%',
                        position: 'relative',
                        flexShrink: 0,
                      }}
                      aria-hidden={index !== i}
                    >
                      <img
                        src={src}
                        alt={`커플 사진 ${i + 1}`}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          filter: 'brightness(0.95) contrast(1.05)',
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* 스크림 */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 55%, rgba(0,0,0,0) 100%)',
                  }}
                />

                {/* 텍스트 + CTA */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'flex-start',
                    padding: '32px 36px 40px',
                  }}
                >
                  <div
                    style={{
                      maxWidth: 720,
                      color: '#fff',
                      padding: '16px 20px',
                    }}
                  >
                    <h1
                      style={{
                        fontSize: 28,
                        lineHeight: 1.25,
                        fontWeight: 800,
                        margin: '0 0 8px 0',
                        textShadow: '0 1px 2px rgba(0,0,0,.45)',
                      }}
                    >
                      안녕하세요, {user.name}님!
                    </h1>
                    <p
                      style={{
                        fontSize: 15,
                        margin: '0 0 14px 0',
                        opacity: 0.9,
                        textShadow: '0 1px 2px rgba(0,0,0,.35)',
                      }}
                    >
                      결혼준비 여행을 시작하기 위해 웨딩 일정을 등록해 주세요
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'center',
                        flexWrap: 'wrap',
                      }}
                    >
                      <button
                        onClick={handleAddJourneyOpen}
                        style={{
                          padding: '10px 14px',
                          borderRadius: 9999,
                          background: 'rgba(255,255,255,.96)',
                          color: '#111827',
                          border: '1px solid rgba(17,24,39,.06)',
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: '.2px',
                          cursor: 'pointer',
                          transition:
                            'transform .15s ease, box-shadow .15s ease, background .15s',
                          boxShadow: '0 10px 20px rgba(0,0,0,.18)',
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = 'translateY(-1px)';
                          e.currentTarget.style.background = '#fff';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.background =
                            'rgba(255,255,255,.96)';
                        }}
                      >
                        웨딩 일정 등록하기 →
                      </button>

                      <button
                        style={{
                          padding: '8px 10px',
                          borderRadius: 9999,
                          background: 'rgba(255,255,255,.12)',
                          color: '#fff',
                          border: '1px solid rgba(255,255,255,.25)',
                          fontSize: 13,
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'background .15s ease',
                        }}
                        onMouseOver={(e) =>
                          (e.currentTarget.style.background =
                            'rgba(255,255,255,.18)')
                        }
                        onMouseOut={(e) =>
                          (e.currentTarget.style.background =
                            'rgba(255,255,255,.12)')
                        }
                      >
                        나중에 볼게요
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 좌우 네비게이션 */}
              <button
                aria-label="이전 사진"
                onClick={prev}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 44,
                  height: 44,
                  color: '#1f2937',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(4px)',
                  border: 'none',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '50%',
                  fontSize: '24px',
                  fontWeight: 'bold',
                }}
              >
                ‹
              </button>
              <button
                aria-label="다음 사진"
                onClick={next}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 44,
                  height: 44,
                  color: '#1f2937',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(4px)',
                  border: 'none',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '50%',
                  fontSize: '24px',
                  fontWeight: 'bold',
                }}
              >
                ›
              </button>

              {/* 인디케이터 */}
              <div
                role="tablist"
                aria-label="슬라이드 인디케이터"
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 14,
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={index === i}
                    aria-label={`${i + 1}번 슬라이드로 이동`}
                    onClick={() => go(i)}
                    style={{
                      width: index === i ? 26 : 10,
                      height: 10,
                      borderRadius: 999,
                      border: '1px solid rgba(255,255,255,.7)',
                      background:
                        index === i
                          ? 'rgba(255,255,255,.95)'
                          : 'rgba(255,255,255,.6)',
                      transition: 'width .25s ease, background .2s ease',
                      cursor: 'pointer',
                      backdropFilter: 'blur(2px)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 메인 콘텐츠 */}
        <div
          style={{ maxWidth: '1142px', margin: '0 auto', padding: '0 24px' }}
        >
          {/* 로딩 상태 */}
          {isLoading && (
            <div style={{ textAlign: 'center', padding: '48px 24px' }}>
              <div style={{ fontSize: '24px', marginBottom: '16px' }}>⏳</div>
              <p style={{ color: '#6b7280' }}>체크리스트를 불러오는 중...</p>
            </div>
          )}

          {/* 에러 상태 */}
          {error && (
            <div
              style={{
                textAlign: 'center',
                padding: '48px 24px',
                backgroundColor: '#fef2f2',
                borderRadius: '12px',
                border: '1px solid #fecaca',
                marginBottom: '24px',
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '16px' }}>⚠️</div>
              <p style={{ color: '#dc2626', marginBottom: '16px' }}>{error}</p>
              <button
                onClick={() => fetchItems()}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: '#dc2626',
                  color: '#fff',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                다시 시도
              </button>
            </div>
          )}

          {!isLoading && !error && (
            <>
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
                    fontWeight: 600,
                    color: '#111827',
                    margin: 0,
                  }}
                >
                  결혼준비 여정
                </h2>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>
                  총{' '}
                  {Object.keys(checklistsByCategory).length +
                    sortedJourneys.length}
                  개
                </span>
              </div>

              <div style={{ marginBottom: '48px' }}>
                {/* ✅ Checklist 기반 카테고리 전부 표시 */}
                {Object.entries(checklistsByCategory).map(
                  ([category, items], i) => (
                    <div
                      key={category}
                      style={{ position: 'relative', marginBottom: 12 }}
                    >
                      <JourneySimple
                        index={i}
                        title={`${category} 준비`}
                        subtitle={`${category}와 관련된 항목들을 진행하고 있습니다.`}
                        badge={formatDate()}
                        items={items.slice(0, 4).map((it) => ({
                          // 체크리스트 아이템의 이름 필드가 어떤 키로 올지 몰라서 방어적으로 매핑
                          label:
                            (it as any).title ??
                            (it as any).name ??
                            (it as any).taskName ??
                            (it as any).content ??
                            it.categoryName ??
                            '항목',
                          completed: !!(it as any).isCompleted,
                        }))}
                        theme={getCategoryTheme(category)}
                        status={getCategoryStatus(category)}
                        progress={getCategoryProgress(category)}
                      />
                    </div>
                  ),
                )}

                {/* Journey 스토어의 데이터도 함께 표시 */}
                {sortedJourneys.map((j, i) => (
                  <div
                    key={j.id}
                    style={{ position: 'relative', marginBottom: 12 }}
                  >
                    <JourneySimple
                      index={i + Object.keys(checklistsByCategory).length}
                      title={j.title}
                      subtitle={j.subtitle}
                      badge={j.badge}
                      items={j.items.map((item) => item.label)}
                      theme={j.theme}
                      status={j.status === 'done' ? 'completed' : j.status}
                      progress={j.progress}
                    />
                    {/* 삭제 버튼 */}
                    <div className="mt-2 flex justify-end">
                      <button
                        onClick={() => deleteJourney(j.id)}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                ))}

                {/* 데이터가 없을 때 */}
                {Object.keys(checklistsByCategory).length === 0 &&
                  sortedJourneys.length === 0 && (
                    <div
                      style={{
                        textAlign: 'center',
                        padding: '48px 24px',
                        color: '#6b7280',
                        backgroundColor: '#f9fafb',
                        borderRadius: '12px',
                        border: '2px dashed #d1d5db',
                      }}
                    >
                      <div style={{ fontSize: '48px', marginBottom: '16px' }}>
                        📝
                      </div>
                      <h3
                        style={{
                          fontSize: '18px',
                          fontWeight: 600,
                          marginBottom: '8px',
                          color: '#374151',
                        }}
                      >
                        아직 등록된 여정이 없습니다
                      </h3>
                      <p style={{ marginBottom: '24px' }}>
                        체크리스트를 완료하거나 새로운 웨딩 일정을 등록해 보세요
                      </p>
                      <button
                        onClick={handleAddJourneyOpen}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '8px',
                          background: '#f59e0b',
                          color: '#fff',
                          border: 'none',
                          fontSize: '14px',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        웨딩 일정 등록하기
                      </button>
                    </div>
                  )}
              </div>

              {/* 페이징 - 데이터가 있을 때만 표시 */}
              {(Object.keys(checklistsByCategory).length > 0 ||
                sortedJourneys.length > 0) && (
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
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>1</span>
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
                      marginLeft: 16,
                    }}
                  >
                    1/1페이지
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {/* 일정 등록 폼 모달 */}
        {isFormOpen && (
          <JourneyForm
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}
      </div>
    );
  }

  // 로그인 X 화면 (기존)
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            혼문에 오신 것을 환영합니다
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
