// src/store/useChecklistMetaStore.ts
import { create } from 'zustand';

export type JourneyStatus = 'pending' | 'in-progress' | 'completed';

export type Meta = {
  badge: string;     // YYYY-MM
  status: JourneyStatus;
  progress: number;  // 0~100
};

type State = {
  meta: Record<number, Meta>; // key = checklist.id
  setMeta: (id: number, m: Partial<Meta>) => void;
  removeMeta: (id: number) => void;
  loadFromStorage: () => void;
};

const STORAGE_KEY = 'checklist-meta-v1';

function save(meta: Record<number, Meta>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
}

export const useChecklistMetaStore = create<State>((set, get) => ({
  meta: {},
  setMeta: (id, m) => {
    const next = { ...get().meta, [id]: { ...get().meta[id], ...m } };
    set({ meta: next });
    save(next);
  },
  removeMeta: (id) => {
    const next = { ...get().meta };
    delete next[id];
    set({ meta: next });
    save(next);
  },
  loadFromStorage: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) set({ meta: JSON.parse(raw) });
    } catch {
      // ignore
    }
  },
}));
