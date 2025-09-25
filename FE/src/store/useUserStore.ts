// src/store/useUserStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { login as loginAPI, signup as signupAPI } from "../api/authService";
import type { SignupPayload } from "../types/auth";
import { saveTheme, getTheme, getChecklistData, clearChecklistData } from "../utils/checklistStorage";

export type Theme = "bright_day" | "dark_night" | "outdoor_wedding";
export interface User { id: number; email: string; name: string; selectedCategories?: number[]; coupleId?: number; inviteCode?: string; }

interface UserStore {
  isLoggedIn: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  token: string | null;

  theme: Theme;

  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (payload: SignupPayload) => Promise<boolean>;
  updateProfile: (userData: Partial<User>) => Promise<boolean>;
  setTheme: (theme: Theme) => void;
  clearError: () => void;
}

const ZUSTAND_KEY = "user-storage";

function readThemeFromLocal(): Theme {
  const t = getTheme();
  if (t === "bright_day" || t === "dark_night" || t === "outdoor_wedding") return t;
  if (t === "bright") return "bright_day";
  if (t === "dark") return "dark_night";
  if (t === "outdoor") return "outdoor_wedding";
  return "bright_day";
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      user: null,
      isLoading: false,
      error: null,
      token: null,
      theme: readThemeFromLocal(),

      // ✅ 로그인
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { user: userResponse, token } = await loginAPI({ email, password });

          if (!token) {
            // 토큰이 꼭 필요 없다면 경고만 띄우고 진행해도 되지만, 상태는 true로 올림
            console.warn("로그인 토큰이 응답에 없습니다.");
          }

          // 서버에서 받은 유저 정보를 그대로 사용
          const baseUser: User = {
            id: userResponse.id,
            email: userResponse.email,
            name: userResponse.name,
            coupleId: userResponse.coupleId ?? undefined,
          };

          // 체크리스트 데이터가 있으면 병합
          const ttl = getChecklistData();
          const merged: User = ttl?.selectedCategories?.length
            ? { ...baseUser, selectedCategories: ttl.selectedCategories }
            : baseUser;

          // ✅ set 한 번에 — persist가 저장을 처리함 (수동 localStorage.setItem 제거)
          set({
            user: merged,
            token: token ?? null,
            isLoggedIn: true,
            isLoading: false,
            error: null,
          });

          // 로그인 성공 시 체크리스트 데이터 정리
          if (ttl?.selectedCategories?.length) {
            clearChecklistData();
          }

          return true;
        } catch (e: unknown) {
          set({ isLoading: false, error: e instanceof Error ? e.message : "로그인에 실패했습니다." });
          return false;
        }
      },

      logout: () => {
        const prevTheme = get().theme;
        // persist 항목만 정리
        localStorage.removeItem(ZUSTAND_KEY);
        localStorage.removeItem("authToken");
        set({ user: null, token: null, isLoggedIn: false, isLoading: false, error: null, theme: prevTheme });
        saveTheme(prevTheme);
      },

      signup: async (payload: SignupPayload) => {
        set({ isLoading: true, error: null });
        try {
          const signupData = {
            ...payload,
            selectedCategories: payload.selectedCategories || []
          };

          await signupAPI(signupData);
          set({ isLoading: false });

          const ttl = getChecklistData();
          if (ttl?.selectedCategories?.length) {
            const curr = get().user;
            if (curr) set({ user: { ...curr, selectedCategories: ttl.selectedCategories } });
            clearChecklistData();
          }
          return true;
        } catch (e: unknown) {
          set({ isLoading: false, error: e instanceof Error ? e.message : "회원가입에 실패했습니다." });
          return false;
        }
      },

      updateProfile: async (userData: Partial<User>) => {
        const curr = get().user;
        if (!curr) return false;
        set({ isLoading: true, error: null });
        try {
          set({ user: { ...curr, ...userData }, isLoading: false });
          return true;
        } catch (e: unknown) {
          set({ isLoading: false, error: e instanceof Error ? e.message : "프로필 업데이트에 실패했습니다." });
          return false;
        }
      },

      setTheme: (theme) => { saveTheme(theme); set({ theme }); },

      clearError: () => set({ error: null }),
    }),
    {
      name: ZUSTAND_KEY,
      partialize: (s) => ({ isLoggedIn: s.isLoggedIn, user: s.user, token: s.token, theme: s.theme }),
      onRehydrateStorage: () => (state) => { if (state) saveTheme(state.theme); },
    }
  )
);