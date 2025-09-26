// // src/store/useChecklistStore.ts
// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';

// export interface ChecklistItem {
//   id: number;
//   categoryId: number;
//   categoryName: string;
//   isCompleted: boolean;
//   importance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL';
// }

// interface ChecklistStore {
//   items: ChecklistItem[];
//   isLoading: boolean;
//   error: string | null;
//   coupleId: number | null;

//   // 커플 ID 설정
//   setCoupleId: (id: number) => void;

//   // 아이템 토글
//   toggleItem: (id: number) => Promise<void>;
  
//   // 아이템 추가 (회원가입 시 카테고리 기반으로 생성)
//   createItem: (categoryId: number, importance: 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL') => Promise<void>;
  
//   // 아이템 삭제
//   removeItem: (id: number) => Promise<void>;
  
//   // 서버에서 데이터 가져오기
//   fetchItems: () => Promise<void>;
  
//   // 에러 클리어
//   clearError: () => void;
// }

// const CHECKLIST_STORE_KEY = 'checklist-storage';

// // API 기본 URL
// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081';

// export const useChecklistStore = create<ChecklistStore>()(
//   persist(
//     (set, get) => ({
//       items: [],
//       isLoading: false,
//       error: null,
//       coupleId: null,

//       setCoupleId: (id) => set({ coupleId: id }),

//       toggleItem: async (id) => {
//         const item = get().items.find(item => item.id === id);
//         if (!item) return;

//         try {
//           const token = localStorage.getItem('token'); // authToken → token으로 변경
          
//           if (!token) {
//             throw new Error('인증 토큰이 없습니다.');
//           }

//           const response = await fetch(`${API_BASE_URL}/api/checklist/${id}`, {
//             method: 'PUT',
//             headers: {
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${token}`,
//             },
//             body: JSON.stringify({
//               categoryId: item.categoryId,
//               isCompleted: !item.isCompleted,
//               importance: item.importance,
//             }),
//           });

//           if (!response.ok) {
//             throw new Error(`서버 오류: ${response.status}`);
//           }

//           const updatedItem: ChecklistItem = await response.json();

//           // 로컬 상태 업데이트
//           set((state) => ({
//             items: state.items.map((item) =>
//               item.id === id ? updatedItem : item
//             ),
//           }));
//         } catch (error) {
//           console.error('체크리스트 토글 실패:', error);
//           set({
//             error: error instanceof Error ? error.message : '토글 실패',
//           });
//         }
//       },

//       createItem: async (categoryId, importance) => {
//         try {
//           const { coupleId } = get();
//           const token = localStorage.getItem('token'); // authToken → token으로 변경
          
//           if (!token) {
//             throw new Error('인증 토큰이 없습니다.');
//           }

//           if (!coupleId) {
//             throw new Error('커플 ID가 설정되지 않았습니다.');
//           }

//           const response = await fetch(`${API_BASE_URL}/api/checklist?coupleId=${coupleId}`, {
//             method: 'POST',
//             headers: {
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${token}`,
//             },
//             body: JSON.stringify({
//               categoryId,
//               isCompleted: false,
//               importance,
//             }),
//           });

//           if (!response.ok) {
//             throw new Error(`서버 오류: ${response.status}`);
//           }

//           const newItem: ChecklistItem = await response.json();

//           set((state) => ({
//             items: [...state.items, newItem],
//           }));
//         } catch (error) {
//           console.error('체크리스트 생성 실패:', error);
//           set({
//             error: error instanceof Error ? error.message : '생성 실패',
//           });
//         }
//       },

//       removeItem: async (id) => {
//         try {
//           const token = localStorage.getItem('token'); // authToken → token으로 변경
          
//           if (!token) {
//             throw new Error('인증 토큰이 없습니다.');
//           }

//           const response = await fetch(`${API_BASE_URL}/api/checklist/${id}`, {
//             method: 'DELETE',
//             headers: {
//               'Authorization': `Bearer ${token}`,
//             },
//           });

//           if (!response.ok) {
//             throw new Error(`서버 오류: ${response.status}`);
//           }

//           // 로컬 상태에서 제거
//           set((state) => ({
//             items: state.items.filter((item) => item.id !== id),
//           }));
//         } catch (error) {
//           console.error('체크리스트 삭제 실패:', error);
//           set({
//             error: error instanceof Error ? error.message : '삭제 실패',
//           });
//         }
//       },

//       fetchItems: async () => {
//         set({ isLoading: true, error: null });

//         try {
//           const { coupleId } = get();
          
//           // 토큰 찾기 - 여러 가능한 키로 시도
//           let token = localStorage.getItem('token') || 
//                      localStorage.getItem('authToken') ||
//                      localStorage.getItem('accessToken');
          
//           // user-storage에서 토큰 찾기
//           if (!token) {
//             const userStorage = localStorage.getItem('user-storage');
//             if (userStorage) {
//               const userData = JSON.parse(userStorage);
//               token = userData?.state?.token || userData?.token;
//             }
//           }
          
//           console.log('찾은 토큰:', token);
//           console.log('coupleId:', coupleId);
          
//           if (!token) {
//             throw new Error('인증 토큰이 없습니다. 로그인이 필요합니다.');
//           }

//           if (!coupleId) {
//             throw new Error('커플 ID가 설정되지 않았습니다.');
//           }

//           console.log('체크리스트 조회 시도:', `${API_BASE_URL}/api/checklist?coupleId=${coupleId}`);

//           const response = await fetch(`${API_BASE_URL}/api/checklist?coupleId=${coupleId}`, {
//             method: 'GET',
//             headers: {
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${token}`,
//             },
//           });

//           console.log('API 응답 상태:', response.status);

//           if (!response.ok) {
//             throw new Error(`서버 오류: ${response.status}`);
//           }

//           const data: ChecklistItem[] = await response.json();
          
//           console.log('체크리스트 조회 성공:', data);
          
//           set({
//             items: data,
//             isLoading: false,
//             error: null,
//           });
//         } catch (error) {
//           console.error('체크리스트 로딩 실패:', error);
//           set({
//             error: error instanceof Error ? error.message : '데이터를 불러올 수 없습니다',
//             isLoading: false,
//           });
//         }
//       },

//       clearError: () => set({ error: null }),
//     }),
//     {
//       name: CHECKLIST_STORE_KEY,
//       partialize: (state) => ({
//         items: state.items,
//         coupleId: state.coupleId,
//       }),
//     }
//   )
// );

// src/store/useChecklistStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Importance = 'REQUIRED' | 'IMPORTANT' | 'OPTIONAL';

export interface ChecklistItem {
  id: number;
  categoryId: number;
  categoryName: string;
  isCompleted: boolean;
  importance: Importance;
}

interface ChecklistStore {
  items: ChecklistItem[];
  isLoading: boolean;
  error: string | null;
  coupleId: number | null;

  // 커플 ID 설정
  setCoupleId: (id: number) => void;

  // 단건 갱신 (PUT) - 부분 업데이트 허용
  updateItem: (id: number, updates: Partial<Pick<ChecklistItem, 'categoryId' | 'isCompleted' | 'importance'>>) => Promise<ChecklistItem | null>;

  // 아이템 토글 (isCompleted flip)
  toggleItem: (id: number) => Promise<void>;

  // 아이템 생성 (POST)
  createItem: (categoryId: number, importance: Importance) => Promise<void>;

  // 아이템 삭제 (DELETE)
  removeItem: (id: number) => Promise<void>;

  // 서버에서 데이터 가져오기 (GET)
  fetchItems: () => Promise<void>;

  // 에러 클리어
  clearError: () => void;
}

const CHECKLIST_STORE_KEY = 'checklist-storage';

// API 기본 URL
// 주: .env의 VITE_API_BASE_URL이 있으면 그걸 우선 사용.
// 없다면 로컬 백엔드 기본 포트(8081)로 동작하게 함.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081';

/** 여러 위치에서 토큰을 찾아오는 유틸 */
function getToken(): string | null {
  // 1) 가장 흔한 키들
  let token =
    localStorage.getItem('token') ||
    localStorage.getItem('authToken') ||
    localStorage.getItem('accessToken');

  // 2) Zustand user-storage 내부
  if (!token) {
    try {
      const userStorage = localStorage.getItem('user-storage');
      if (userStorage) {
        const parsed = JSON.parse(userStorage);
        token = parsed?.state?.token || parsed?.token || null;
      }
    } catch {
      // ignore JSON parse error
    }
  }
  return token;
}

export const useChecklistStore = create<ChecklistStore>()(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,
      error: null,
      coupleId: null,

      setCoupleId: (id) => set({ coupleId: id }),

      // ✅ PUT: 부분 업데이트 지원
      updateItem: async (id, updates) => {
        const token = getToken();
        if (!token) {
          set({ error: '인증 토큰이 없습니다. 로그인이 필요합니다.' });
          return null;
        }

        const current = get().items.find((it) => it.id === id);
        if (!current) {
          set({ error: `ID ${id}에 해당하는 항목을 찾을 수 없습니다.` });
          return null;
        }

        // 서버 명세상 PUT 바디는 categoryId / isCompleted / importance 모두 허용
        // → 현재 값과 업데이트 값을 머지하여 보냄
        const body = {
          categoryId: updates.categoryId ?? current.categoryId,
          isCompleted: updates.isCompleted ?? current.isCompleted,
          importance: updates.importance ?? current.importance,
        };

        try {
          const res = await fetch(`${API_BASE_URL}/api/checklist/${id}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(body),
          });

          if (!res.ok) {
            throw new Error(`수정 실패 (${res.status})`);
          }

          const updated: ChecklistItem = await res.json();

          // 로컬 상태 반영
          set((state) => ({
            items: state.items.map((it) => (it.id === id ? updated : it)),
            error: null,
          }));

          return updated;
        } catch (e: any) {
          console.error('체크리스트 수정 실패:', e);
          set({ error: e?.message ?? '수정 중 오류가 발생했습니다.' });
          return null;
        }
      },

      // ✅ 토글은 updateItem을 활용해 중복 제거
      toggleItem: async (id) => {
        const it = get().items.find((x) => x.id === id);
        if (!it) return;
        await get().updateItem(id, { isCompleted: !it.isCompleted });
      },

      // ✅ POST
      createItem: async (categoryId, importance) => {
        const token = getToken();
        if (!token) {
          set({ error: '인증 토큰이 없습니다. 로그인이 필요합니다.' });
          return;
        }

        const { coupleId } = get();
        if (!coupleId) {
          set({ error: '커플 ID가 설정되지 않았습니다.' });
          return;
        }

        try {
          const res = await fetch(`${API_BASE_URL}/api/checklist?coupleId=${coupleId}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              categoryId,
              isCompleted: false,
              importance,
            }),
          });

          if (!res.ok) {
            throw new Error(`생성 실패 (${res.status})`);
          }

          const created: ChecklistItem = await res.json();

          set((state) => ({
            items: [created, ...state.items],
            error: null,
          }));
        } catch (e: any) {
          console.error('체크리스트 생성 실패:', e);
          set({ error: e?.message ?? '생성 실패' });
        }
      },

      // ✅ DELETE
      removeItem: async (id) => {
        const token = getToken();
        if (!token) {
          set({ error: '인증 토큰이 없습니다. 로그인이 필요합니다.' });
          return;
        }

        try {
          const res = await fetch(`${API_BASE_URL}/api/checklist/${id}`, {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          // 백엔드 명세: 204 No Content
          if (!res.ok && res.status !== 204) {
            throw new Error(`삭제 실패 (${res.status})`);
          }

          set((state) => ({
            items: state.items.filter((it) => it.id !== id),
            error: null,
          }));
        } catch (e: any) {
          console.error('체크리스트 삭제 실패:', e);
          set({ error: e?.message ?? '삭제 실패' });
        }
      },

      // ✅ GET
      fetchItems: async () => {
        set({ isLoading: true, error: null });

        try {
          const { coupleId } = get();
          const token = getToken();

          if (!token) {
            throw new Error('인증 토큰이 없습니다. 로그인이 필요합니다.');
          }
          if (!coupleId) {
            throw new Error('커플 ID가 설정되지 않았습니다.');
          }

          const url = `${API_BASE_URL}/api/checklist?coupleId=${coupleId}`;
          console.log('체크리스트 조회 시도:', url);

          const res = await fetch(url, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          });

          console.log('API 응답 상태:', res.status);

          if (!res.ok) {
            throw new Error(`서버 오류: ${res.status}`);
          }

          const data: ChecklistItem[] = await res.json();
          console.log('체크리스트 조회 성공:', data);

          set({
            items: data,
            isLoading: false,
            error: null,
          });
        } catch (e: any) {
          console.error('체크리스트 로딩 실패:', e);
          set({
            error: e?.message ?? '데이터를 불러올 수 없습니다',
            isLoading: false,
          });
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: CHECKLIST_STORE_KEY,
      partialize: (state) => ({
        items: state.items,
        coupleId: state.coupleId,
      }),
    }
  )
);
