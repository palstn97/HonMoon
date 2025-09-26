// // src/store/useJourneyStore.ts
// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';

// export interface JourneyItem {
//   label: string;
//   completed: boolean;
// }

// export interface Journey {
//   id: string;
//   title: string;
//   subtitle: string;
//   badge: string; // '2024.03' 또는 '언제든'
//   items: JourneyItem[];
//   theme: 'yellow' | 'orange' | 'blue' | 'green';
//   status: 'in-progress' | 'upcoming' | 'done' | 'completed' | 'cancelled';
//   progress: number;
//   createdAt: Date;
//   updatedAt: Date;
// }

// interface JourneyStore {
//   journeys: Journey[];
//   isLoading: boolean;
//   error: string | null;

//   // 일정 추가
//   addJourney: (
//     journey: Omit<Journey, 'id' | 'createdAt' | 'updatedAt'>,
//   ) => void;

//   // 일정 수정
//   updateJourney: (id: string, updates: Partial<Journey>) => void;

//   // 일정 삭제
//   deleteJourney: (id: string) => void;

//   // 체크리스트 항목 토글
//   toggleJourneyItem: (journeyId: string, itemIndex: number) => void;

//   // 진행률 업데이트
//   updateProgress: (id: string, progress: number) => void;

//   // 날짜순 정렬된 일정 가져오기
//   getSortedJourneys: () => Journey[];

//   // 에러 클리어
//   clearError: () => void;
// }

// // '2024.03' -> 202403, '언제든' 등 숫자 아님 -> Infinity (맨 뒤로)
// const parseBadge = (badge: string) => {
//   if (!badge) return Number.POSITIVE_INFINITY;
//   if (badge.trim() === '언제든') return Number.POSITIVE_INFINITY;

//   // 'YYYY.MM.DD HH:mm' | 'YYYY.MM' 모두 지원
//   const full = badge.match(/^(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})$/);
//   if (full) {
//     const [_, y, m, d, hh, mm] = full;
//     return new Date(
//       Number(y),
//       Number(m) - 1,
//       Number(d),
//       Number(hh),
//       Number(mm),
//     ).getTime();
//   }
//   const ym = badge.match(/^(\d{4})\.(\d{2})$/);
//   if (ym) {
//     const [_, y, m] = ym;
//     return new Date(Number(y), Number(m) - 1, 1, 0, 0).getTime();
//   }
//   return Number.POSITIVE_INFINITY;
// };
// // 초기 샘플 데이터
// const initialJourneys: Journey[] = [
//   {
//     id: '1',
//     title: '웨딩 드레스 & 정장 준비',
//     subtitle:
//       '웨딩드레스, 정장, 신발, 속옷, 액세서리 등 신랑신부 의상을 준비하는 단계입니다.',
//     badge: '2024.03',
//     items: [
//       { label: '웨딩드레스', completed: true },
//       { label: '정장', completed: true },
//       { label: '신발', completed: false },
//       { label: '속옷', completed: false },
//     ],
//     theme: 'yellow',
//     status: 'in-progress',
//     progress: 50,
//     createdAt: new Date('2024-01-15'),
//     updatedAt: new Date('2024-01-20'),
//   },
//   {
//     id: '2',
//     title: '웨딩촬영 준비하기',
//     subtitle:
//       '스냅촬영, 본식촬영 스튜디오 예약 및 촬영 일정을 잡는 단계입니다.',
//     badge: '2024.02',
//     items: [
//       { label: '스튜디오 예약', completed: true },
//       { label: '촬영 일정', completed: false },
//       { label: '메이크업', completed: false },
//     ],
//     theme: 'yellow',
//     status: 'in-progress',
//     progress: 33,
//     createdAt: new Date('2024-01-10'),
//     updatedAt: new Date('2024-01-15'),
//   },
//   {
//     id: '3',
//     title: '스드메 & 웨딩 준비',
//     subtitle:
//       '스튜디오, 드레스, 메이크업 예약 및 웨딩홀 계약을 진행하는 단계입니다.',
//     badge: '2024.01',
//     items: [
//       { label: '웨딩홀', completed: true },
//       { label: '스튜디오', completed: true },
//       { label: '드레스', completed: true },
//       { label: '메이크업', completed: false },
//     ],
//     theme: 'orange',
//     status: 'in-progress',
//     progress: 75,
//     createdAt: new Date('2024-01-05'),
//     updatedAt: new Date('2024-01-12'),
//   },
//   {
//     id: '4',
//     title: '신혼 여행지 정하기',
//     subtitle:
//       '허니문 여행지 선정, 항공편 예약, 숙소 예약 등을 준비하는 단계입니다.',
//     badge: '2024.04',
//     items: [
//       { label: '여행지 선정', completed: false },
//       { label: '항공편', completed: false },
//       { label: '숙소', completed: false },
//     ],
//     theme: 'blue',
//     status: 'upcoming',
//     progress: 0,
//     createdAt: new Date('2024-01-20'),
//     updatedAt: new Date('2024-01-20'),
//   },
// ];

// const JOURNEY_STORE_KEY = 'journey-storage';

// export const useJourneyStore = create<JourneyStore>()(
//   persist(
//     (set, get) => ({
//       journeys: initialJourneys,
//       isLoading: false,
//       error: null,

//       addJourney: (journeyData) => {
//         const newJourney: Journey = {
//           ...journeyData,
//           id: Date.now().toString(),
//           createdAt: new Date(),
//           updatedAt: new Date(),
//         };

//         set((state) => ({
//           journeys: [...state.journeys, newJourney],
//         }));
//       },

//       updateJourney: (id, updates) => {
//         set((state) => ({
//           journeys: state.journeys.map((journey) =>
//             journey.id === id
//               ? { ...journey, ...updates, updatedAt: new Date() }
//               : journey,
//           ),
//         }));
//       },

//       deleteJourney: (id) => {
//         set((state) => ({
//           journeys: state.journeys.filter((journey) => journey.id !== id),
//         }));
//       },

//       toggleJourneyItem: (journeyId, itemIndex) => {
//         set((state) => ({
//           journeys: state.journeys.map((journey) => {
//             if (journey.id === journeyId) {
//               const updatedItems = [...journey.items];
//               updatedItems[itemIndex].completed =
//                 !updatedItems[itemIndex].completed;

//               // 진행률 자동 계산
//               const completedCount = updatedItems.filter(
//                 (item) => item.completed,
//               ).length;
//               const progress =
//                 updatedItems.length > 0
//                   ? Math.round((completedCount / updatedItems.length) * 100)
//                   : 0;

//               return {
//                 ...journey,
//                 items: updatedItems,
//                 progress,
//                 updatedAt: new Date(),
//               };
//             }
//             return journey;
//           }),
//         }));
//       },

//       updateProgress: (id, progress) => {
//         set((state) => ({
//           journeys: state.journeys.map((journey) =>
//             journey.id === id
//               ? { ...journey, progress, updatedAt: new Date() }
//               : journey,
//           ),
//         }));
//       },

//       getSortedJourneys: () => {
//         const { journeys } = get();
//         return [...journeys].sort(
//           (a, b) => parseBadge(a.badge) - parseBadge(b.badge),
//         );
//       },

//       clearError: () => set({ error: null }),
//     }),
//     {
//       name: JOURNEY_STORE_KEY,
//       partialize: (state) => ({
//         journeys: state.journeys,
//       }),
//     },
//   ),
// );

// // src/store/useJourneyStore.ts
// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';

// export interface JourneyItem {
//   label: string;
//   completed: boolean;
// }

// export interface Journey {
//   id: string;
//   title: string;
//   subtitle: string;
//   badge: string; // '2024.03' 또는 '언제든'
//   items: JourneyItem[];
//   theme: 'yellow' | 'orange' | 'blue' | 'green';
//   status: 'in-progress' | 'upcoming' | 'done' | 'completed' | 'cancelled';
//   progress: number;
//   createdAt: Date;
//   updatedAt: Date;
// }

// interface JourneyStore {
//   journeys: Journey[];
//   isLoading: boolean;
//   error: string | null;

//   // 일정 추가
//   addJourney: (
//     journey: Omit<Journey, 'id' | 'createdAt' | 'updatedAt'>,
//   ) => void;

//   // 일정 수정
//   updateJourney: (id: string, updates: Partial<Journey>) => void;

//   // 일정 삭제
//   deleteJourney: (id: string) => void;

//   // 체크리스트 항목 토글
//   toggleJourneyItem: (journeyId: string, itemIndex: number) => void;

//   // 진행률 업데이트
//   updateProgress: (id: string, progress: number) => void;

//   // 날짜순 정렬된 일정 가져오기
//   getSortedJourneys: () => Journey[];

//   // 에러 클리어
//   clearError: () => void;
// }

// // '2024.03' -> 202403, '언제든' 등 숫자 아님 -> Infinity (맨 뒤로)
// const parseBadge = (badge: string) => {
//   if (!badge) return Number.POSITIVE_INFINITY;
//   if (badge.trim() === '언제든') return Number.POSITIVE_INFINITY;

//   // 'YYYY.MM.DD HH:mm' | 'YYYY.MM' 모두 지원
//   const full = badge.match(/^(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})$/);
//   if (full) {
//     const [_, y, m, d, hh, mm] = full;
//     return new Date(
//       Number(y),
//       Number(m) - 1,
//       Number(d),
//       Number(hh),
//       Number(mm),
//     ).getTime();
//   }
//   const ym = badge.match(/^(\d{4})\.(\d{2})$/);
//   if (ym) {
//     const [_, y, m] = ym;
//     return new Date(Number(y), Number(m) - 1, 1, 0, 0).getTime();
//   }
//   return Number.POSITIVE_INFINITY;
// };
// // 초기 샘플 데이터
// const initialJourneys: Journey[] = [
//   {
//     id: '1',
//     title: '웨딩 드레스 & 정장 준비',
//     subtitle:
//       '웨딩드레스, 정장, 신발, 속옷, 액세서리 등 신랑신부 의상을 준비하는 단계입니다.',
//     badge: '2024.03',
//     items: [
//       { label: '웨딩드레스', completed: true },
//       { label: '정장', completed: true },
//       { label: '신발', completed: false },
//       { label: '속옷', completed: false },
//     ],
//     theme: 'yellow',
//     status: 'in-progress',
//     progress: 50,
//     createdAt: new Date('2024-01-15'),
//     updatedAt: new Date('2024-01-20'),
//   },
//   {
//     id: '2',
//     title: '웨딩촬영 준비하기',
//     subtitle:
//       '스냅촬영, 본식촬영 스튜디오 예약 및 촬영 일정을 잡는 단계입니다.',
//     badge: '2024.02',
//     items: [
//       { label: '스튜디오 예약', completed: true },
//       { label: '촬영 일정', completed: false },
//       { label: '메이크업', completed: false },
//     ],
//     theme: 'yellow',
//     status: 'in-progress',
//     progress: 33,
//     createdAt: new Date('2024-01-10'),
//     updatedAt: new Date('2024-01-15'),
//   },
//   {
//     id: '3',
//     title: '스드메 & 웨딩 준비',
//     subtitle:
//       '스튜디오, 드레스, 메이크업 예약 및 웨딩홀 계약을 진행하는 단계입니다.',
//     badge: '2024.01',
//     items: [
//       { label: '웨딩홀', completed: true },
//       { label: '스튜디오', completed: true },
//       { label: '드레스', completed: true },
//       { label: '메이크업', completed: false },
//     ],
//     theme: 'orange',
//     status: 'in-progress',
//     progress: 75,
//     createdAt: new Date('2024-01-05'),
//     updatedAt: new Date('2024-01-12'),
//   },
//   {
//     id: '4',
//     title: '신혼 여행지 정하기',
//     subtitle:
//       '허니문 여행지 선정, 항공편 예약, 숙소 예약 등을 준비하는 단계입니다.',
//     badge: '2024.04',
//     items: [
//       { label: '여행지 선정', completed: false },
//       { label: '항공편', completed: false },
//       { label: '숙소', completed: false },
//     ],
//     theme: 'blue',
//     status: 'upcoming',
//     progress: 0,
//     createdAt: new Date('2024-01-20'),
//     updatedAt: new Date('2024-01-20'),
//   },
// ];

// const JOURNEY_STORE_KEY = 'journey-storage';

// export const useJourneyStore = create<JourneyStore>()(
//   persist(
//     (set, get) => ({
//       journeys: initialJourneys,
//       isLoading: false,
//       error: null,

//       addJourney: (journeyData) => {
//         const newJourney: Journey = {
//           ...journeyData,
//           id: Date.now().toString(),
//           createdAt: new Date(),
//           updatedAt: new Date(),
//         };

//         set((state) => ({
//           journeys: [...state.journeys, newJourney],
//         }));
//       },

//       updateJourney: (id, updates) => {
//         set((state) => ({
//           journeys: state.journeys.map((journey) =>
//             journey.id === id
//               ? { ...journey, ...updates, updatedAt: new Date() }
//               : journey,
//           ),
//         }));
//       },

//       deleteJourney: (id) => {
//         set((state) => ({
//           journeys: state.journeys.filter((journey) => journey.id !== id),
//         }));
//       },

//       toggleJourneyItem: (journeyId, itemIndex) => {
//         set((state) => ({
//           journeys: state.journeys.map((journey) => {
//             if (journey.id === journeyId) {
//               const updatedItems = [...journey.items];
//               updatedItems[itemIndex].completed =
//                 !updatedItems[itemIndex].completed;

//               // 진행률 자동 계산
//               const completedCount = updatedItems.filter(
//                 (item) => item.completed,
//               ).length;
//               const progress =
//                 updatedItems.length > 0
//                   ? Math.round((completedCount / updatedItems.length) * 100)
//                   : 0;

//               return {
//                 ...journey,
//                 items: updatedItems,
//                 progress,
//                 updatedAt: new Date(),
//               };
//             }
//             return journey;
//           }),
//         }));
//       },

//       updateProgress: (id, progress) => {
//         set((state) => ({
//           journeys: state.journeys.map((journey) =>
//             journey.id === id
//               ? { ...journey, progress, updatedAt: new Date() }
//               : journey,
//           ),
//         }));
//       },

//       getSortedJourneys: () => {
//         const { journeys } = get();
//         return [...journeys].sort(
//           (a, b) => parseBadge(a.badge) - parseBadge(b.badge),
//         );
//       },

//       clearError: () => set({ error: null }),
//     }),
//     {
//       name: JOURNEY_STORE_KEY,
//       partialize: (state) => ({
//         journeys: state.journeys,
//       }),
//     },
//   ),
// );


// src/store/useJourneyStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface JourneyItem {
  label: string;
  completed: boolean;
}

export interface Journey {
  id: string;
  title: string;
  subtitle: string;
  badge: string; // '2024.03' 또는 '언제든'
  items: JourneyItem[];
  theme: 'yellow' | 'orange' | 'blue' | 'green';
  status: 'in-progress' | 'upcoming' | 'done' | 'completed' | 'cancelled';
  progress: number;
  createdAt: Date;
  updatedAt: Date;
}

interface JourneyStore {
  journeys: Journey[];
  isLoading: boolean;
  error: string | null;

  // 일정 추가
  addJourney: (
    journey: Omit<Journey, 'id' | 'createdAt' | 'updatedAt'>,
  ) => void;

  // 일정 수정
  updateJourney: (id: string, updates: Partial<Journey>) => void;

  // 일정 삭제
  deleteJourney: (id: string) => void;

  // 체크리스트 항목 토글
  toggleJourneyItem: (journeyId: string, itemIndex: number) => void;

  // 진행률 업데이트
  updateProgress: (id: string, progress: number) => void;

  // 날짜순 정렬된 일정 가져오기
  getSortedJourneys: () => Journey[];

  // 에러 클리어
  clearError: () => void;
}

// '2024.03' -> 202403, '언제든' 등 숫자 아님 -> Infinity (맨 뒤로)
const parseBadge = (badge: string) => {
  if (!badge) return Number.POSITIVE_INFINITY;
  if (badge.trim() === '언제든') return Number.POSITIVE_INFINITY;

  // 'YYYY.MM.DD HH:mm' | 'YYYY.MM' 모두 지원
  const full = badge.match(/^(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})$/);
  if (full) {
    const [_, y, m, d, hh, mm] = full;
    return new Date(
      Number(y),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
    ).getTime();
  }
  const ym = badge.match(/^(\d{4})\.(\d{2})$/);
  if (ym) {
    const [_, y, m] = ym;
    return new Date(Number(y), Number(m) - 1, 1, 0, 0).getTime();
  }
  return Number.POSITIVE_INFINITY;
};

const JOURNEY_STORE_KEY = 'journey-storage';

export const useJourneyStore = create<JourneyStore>()(
  persist(
    (set, get) => ({
      journeys: [], // 샘플 데이터 제거 - 빈 배열로 시작
      isLoading: false,
      error: null,

      addJourney: (journeyData) => {
        const newJourney: Journey = {
          ...journeyData,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        set((state) => ({
          journeys: [...state.journeys, newJourney],
        }));
      },

      updateJourney: (id, updates) => {
        set((state) => ({
          journeys: state.journeys.map((journey) =>
            journey.id === id
              ? { ...journey, ...updates, updatedAt: new Date() }
              : journey,
          ),
        }));
      },

      deleteJourney: (id) => {
        set((state) => ({
          journeys: state.journeys.filter((journey) => journey.id !== id),
        }));
      },

      toggleJourneyItem: (journeyId, itemIndex) => {
        set((state) => ({
          journeys: state.journeys.map((journey) => {
            if (journey.id === journeyId) {
              const updatedItems = [...journey.items];
              updatedItems[itemIndex].completed =
                !updatedItems[itemIndex].completed;

              // 진행률 자동 계산
              const completedCount = updatedItems.filter(
                (item) => item.completed,
              ).length;
              const progress =
                updatedItems.length > 0
                  ? Math.round((completedCount / updatedItems.length) * 100)
                  : 0;

              return {
                ...journey,
                items: updatedItems,
                progress,
                updatedAt: new Date(),
              };
            }
            return journey;
          }),
        }));
      },

      updateProgress: (id, progress) => {
        set((state) => ({
          journeys: state.journeys.map((journey) =>
            journey.id === id
              ? { ...journey, progress, updatedAt: new Date() }
              : journey,
          ),
        }));
      },

      getSortedJourneys: () => {
        const { journeys } = get();
        return [...journeys].sort(
          (a, b) => parseBadge(a.badge) - parseBadge(b.badge),
        );
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: JOURNEY_STORE_KEY,
      partialize: (state) => ({
        journeys: state.journeys,
      }),
    },
  ),
);