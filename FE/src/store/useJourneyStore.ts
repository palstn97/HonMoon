// src/store/useJourneyStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

/* =========================
   타입
========================= */
export interface JourneyItem {
  label: string;
  completed: boolean;
}

export interface Journey {
  id: string;
  title: string;
  subtitle: string;
  badge: string; // 'YYYY.MM' | 'YYYY.MM.DD HH:mm' | '언제든'
  items: JourneyItem[];
  theme: 'yellow' | 'orange' | 'blue' | 'green';
  status: 'in-progress' | 'upcoming' | 'done' | 'completed' | 'cancelled';
  progress: number;
  // ⚠️ 로컬스토리지 직렬화 안전하게: ISO 문자열로 보관
  createdAt: string;
  updatedAt: string;
}

interface JourneyStore {
  journeys: Journey[];
  isLoading: boolean;
  error: string | null;

  // 일정 추가/수정/삭제
  addJourney: (
    journey: Omit<Journey, 'id' | 'createdAt' | 'updatedAt'>,
  ) => void;
  updateJourney: (id: string, updates: Partial<Journey>) => void;
  deleteJourney: (id: string) => void;

  // 체크리스트 편집
  toggleJourneyItem: (journeyId: string, itemIndex: number) => void;
  updateJourneyItem: (
    journeyId: string,
    itemIndex: number,
    next: JourneyItem,
  ) => void;
  addJourneyItem: (journeyId: string, label: string) => void;
  deleteJourneyItem: (journeyId: string, itemIndex: number) => void;

  // 진행률 직접 업데이트(필요 시)
  updateProgress: (id: string, progress: number) => void;

  // 읽기 도우미
  getSortedJourneys: () => Journey[];

  // 에러 클리어
  clearError: () => void;
}

/* =========================
   유틸
========================= */
// '2024.03' -> 타임스탬프, 'YYYY.MM.DD HH:mm' 도 지원, 그 외는 Infinity
const parseBadge = (badge: string) => {
  if (!badge) return Number.POSITIVE_INFINITY;
  const trimmed = badge.trim();
  if (trimmed === '언제든') return Number.POSITIVE_INFINITY;

  const full = trimmed.match(/^(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})$/);
  if (full) {
    const [, y, m, d, hh, mm] = full;
    return new Date(
      Number(y),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
    ).getTime();
  }
  const ym = trimmed.match(/^(\d{4})\.(\d{2})$/);
  if (ym) {
    const [, y, m] = ym;
    return new Date(Number(y), Number(m) - 1, 1, 0, 0).getTime();
  }
  return Number.POSITIVE_INFINITY;
};

// 진행률 계산
const calcProgress = (items: JourneyItem[]) => {
  if (!items?.length) return 0;
  const done = items.filter((i) => i.completed).length;
  return Math.round((done / items.length) * 100);
};

// 안전한 ID
const genId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Date.now().toString();

const JOURNEY_STORE_KEY = 'journey-storage';

/* =========================
   Store
========================= */
export const useJourneyStore = create<JourneyStore>()(
  persist(
    (set, get) => ({
      journeys: [],
      isLoading: false,
      error: null,

      addJourney: (journeyData) => {
        const now = new Date().toISOString();
        const withProgress = {
          ...journeyData,
          progress: calcProgress(journeyData.items ?? []),
        };

        const newJourney: Journey = {
          ...withProgress,
          id: genId(),
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({ journeys: [...state.journeys, newJourney] }));
      },

      updateJourney: (id, updates) => {
        set((state) => ({
          journeys: state.journeys.map((j) => {
            if (j.id !== id) return j;
            // items가 들어오면 progress 재계산
            const nextItems = updates.items ?? j.items;
            const nextProgress =
              typeof updates.progress === 'number'
                ? Math.max(0, Math.min(100, updates.progress))
                : calcProgress(nextItems);

            return {
              ...j,
              ...updates,
              items: nextItems,
              progress: nextProgress,
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      deleteJourney: (id) => {
        set((state) => ({
          journeys: state.journeys.filter((j) => j.id !== id),
        }));
      },

      toggleJourneyItem: (journeyId, itemIndex) => {
        const { journeys } = get();
        const target = journeys.find((j) => j.id === journeyId);
        if (!target) return;

        const items = target.items.map((it, i) =>
          i === itemIndex ? { ...it, completed: !it.completed } : it,
        );
        const progress = calcProgress(items);

        set((state) => ({
          journeys: state.journeys.map((j) =>
            j.id === journeyId
              ? { ...j, items, progress, updatedAt: new Date().toISOString() }
              : j,
          ),
        }));
      },

      updateJourneyItem: (journeyId, itemIndex, next) => {
        const { journeys } = get();
        const target = journeys.find((j) => j.id === journeyId);
        if (!target) return;

        const items = target.items.map((it, i) =>
          i === itemIndex ? next : it,
        );
        const progress = calcProgress(items);

        set((state) => ({
          journeys: state.journeys.map((j) =>
            j.id === journeyId
              ? { ...j, items, progress, updatedAt: new Date().toISOString() }
              : j,
          ),
        }));
      },

      addJourneyItem: (journeyId, label) => {
        const { journeys } = get();
        const target = journeys.find((j) => j.id === journeyId);
        if (!target) return;

        const items = [...target.items, { label, completed: false }];
        const progress = calcProgress(items);

        set((state) => ({
          journeys: state.journeys.map((j) =>
            j.id === journeyId
              ? { ...j, items, progress, updatedAt: new Date().toISOString() }
              : j,
          ),
        }));
      },

      deleteJourneyItem: (journeyId, itemIndex) => {
        const { journeys } = get();
        const target = journeys.find((j) => j.id === journeyId);
        if (!target) return;

        const items = target.items.filter((_, i) => i !== itemIndex);
        const progress = calcProgress(items);

        set((state) => ({
          journeys: state.journeys.map((j) =>
            j.id === journeyId
              ? { ...j, items, progress, updatedAt: new Date().toISOString() }
              : j,
          ),
        }));
      },

      updateProgress: (id, progress) => {
        set((state) => ({
          journeys: state.journeys.map((j) =>
            j.id === id
              ? {
                  ...j,
                  progress: Math.max(0, Math.min(100, progress)),
                  updatedAt: new Date().toISOString(),
                }
              : j,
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
      storage: createJSONStorage(() => localStorage),
      // 필요한 키만 저장
      partialize: (state) => ({ journeys: state.journeys }),
      // (선택) 마이그레이션 훅: 타입 변경/스키마 버전 올릴 때 사용
      // version: 1,
      // migrate: (persisted, version) => persisted,
    },
  ),
);
