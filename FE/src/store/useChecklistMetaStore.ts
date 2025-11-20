// src/store/useChecklistMetaStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ChecklistCategoryMeta {
  badge: string; // 날짜 (YYYY-MM-DD)
  status: 'pending' | 'in-progress' | 'completed';
  progress: number; // 0-100
  hidden?: boolean; // 삭제된 카테고리는 숨김 처리
}

interface ChecklistMetaStore {
  categoryMeta: { [categoryName: string]: ChecklistCategoryMeta };
  
  // 카테고리 메타데이터 업데이트
  updateCategoryMeta: (category: string, meta: Partial<ChecklistCategoryMeta>) => void;
  
  // 카테고리 메타데이터 가져오기
  getCategoryMeta: (category: string) => ChecklistCategoryMeta | null;
  
  // 카테고리 숨기기 (삭제)
  hideCategory: (category: string) => void;
  
  // 카테고리 표시하기 (삭제 취소)
  showCategory: (category: string) => void;
  
  // 숨겨진 카테고리 목록 가져오기
  getHiddenCategories: () => string[];
  
  // 특정 카테고리가 숨겨져 있는지 확인
  isCategoryHidden: (category: string) => boolean;
}

const CHECKLIST_META_STORE_KEY = 'checklist-meta-storage';

export const useChecklistMetaStore = create<ChecklistMetaStore>()(
  persist(
    (set, get) => ({
      categoryMeta: {},
      
      updateCategoryMeta: (category, meta) => {
        set((state) => ({
          categoryMeta: {
            ...state.categoryMeta,
            [category]: {
              ...state.categoryMeta[category],
              ...meta,
            }
          }
        }));
      },
      
      getCategoryMeta: (category) => {
        const meta = get().categoryMeta[category];
        return meta || null;
      },
      
      hideCategory: (category) => {
        set((state) => ({
          categoryMeta: {
            ...state.categoryMeta,
            [category]: {
              ...state.categoryMeta[category],
              hidden: true,
            }
          }
        }));
      },
      
      showCategory: (category) => {
        set((state) => ({
          categoryMeta: {
            ...state.categoryMeta,
            [category]: {
              ...state.categoryMeta[category],
              hidden: false,
            }
          }
        }));
      },
      
      getHiddenCategories: () => {
        const { categoryMeta } = get();
        return Object.keys(categoryMeta).filter(category => 
          categoryMeta[category]?.hidden === true
        );
      },
      
      isCategoryHidden: (category) => {
        const meta = get().categoryMeta[category];
        return meta?.hidden === true;
      },
    }),
    {
      name: CHECKLIST_META_STORE_KEY,
      partialize: (state) => ({
        categoryMeta: state.categoryMeta,
      }),
    }
  )
);