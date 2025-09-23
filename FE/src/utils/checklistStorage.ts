export interface ChecklistData {
  selectedCategories: number[]; // API 명세에 맞게 number 배열로 변경
  timestamp: number;
}

// 테마와 카테고리를 분리하여 관리
const THEME_KEY = 'honmoon_theme';
const CHECKLIST_KEY = 'honmoon_checklist';
const EXPIRY_TIME = 15 * 60 * 1000; // 15분 (밀리초)

// 테마 관리 (영구 저장)
export const saveTheme = (theme: string): void => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.warn('테마 저장 실패:', error);
  }
};

export const getTheme = (): string | null => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    console.warn('테마 읽기 실패:', error);
    return null;
  }
};

// 카테고리 관리 (15분 만료)
export const saveChecklistData = (selectedCategories: number[]): void => {
  const checklistData: ChecklistData = {
    selectedCategories,
    timestamp: Date.now()
  };
  
  try {
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklistData));
  } catch (error) {
    console.warn('체크리스트 데이터 저장 실패:', error);
  }
};

export const getChecklistData = (): ChecklistData | null => {
  try {
    const stored = localStorage.getItem(CHECKLIST_KEY);
    if (!stored) return null;
    
    const data: ChecklistData = JSON.parse(stored);
    
    // 15분 경과 확인
    if (Date.now() - data.timestamp > EXPIRY_TIME) {
      clearChecklistData();
      return null;
    }
    
    return data;
  } catch (error) {
    console.warn('체크리스트 데이터 읽기 실패:', error);
    clearChecklistData();
    return null;
  }
};

export const clearChecklistData = (): void => {
  try {
    localStorage.removeItem(CHECKLIST_KEY);
  } catch (error) {
    console.warn('체크리스트 데이터 삭제 실패:', error);
  }
};

export const isChecklistDataExpired = (): boolean => {
  const data = getChecklistData();
  return data === null;
};