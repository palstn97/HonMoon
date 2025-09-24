// // src/types/auth.ts

// /** ---------- API 레벨 (서버 통신) ---------- **/
// export interface SignupPayload {
//   email: string;
//   password: string;
//   name: string;  // API 명세에 맞게 수정
//   inviteCode?: string;  // nullable이므로 optional
//   selectedCategories?: number[];  // nullable이므로 optional
// }

// export interface SignupResponse {
//   message: string;
//   data: {
//     id: number;
//     email: string;
//     name: string;
//   };
// }

// export interface LoginPayload {
//   email: string;
//   password: string;
// }

// export interface LoginResponse {
//   message: string;
//   data: {
//     id: number;
//     email: string;
//     name: string;
//     token: string;
//   };
// }

// export interface ApiError {
//   status: string;  // "400 BAD_REQUEST" 형태
//   code: string;    // "4001", "4002" 등
//   message: string;
//   result: null;
// }

// /** ---------- 폼/클라이언트 레벨 ---------- **/
// /**
//  * 회원가입 폼 데이터
//  * - UI에서 사용자가 입력하는 필드들
//  */
// export interface SignupFormData {
//   name: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
//   inviteCode?: string;  // 초대코드는 선택사항
// }

// /**
//  * 온보딩 체크리스트 데이터 (기존 명세와 다른 구조였다면 수정)
//  * - 현재는 카테고리 선택만 있음
//  */
// export interface ChecklistData {
//   selectedCategories: number[];  // [1, 2, 3] 형태
// }

// /**
//  * 테마 선택 데이터 (로컬에만 저장)
//  */
// export interface ThemeData {
//   selectedTheme: 'bright_day' | 'dark_night' | 'outdoor_wedding';
// }

// /**
//  * 회원가입 시 최종 제출 데이터
//  * - 폼 데이터 + 체크리스트 데이터
//  */
// export interface SignupData extends SignupFormData {
//   checklistData?: ChecklistData;
// }

// src/types/auth.ts

// src/types/auth.ts

/** ---------- API 레벨 (서버 통신) ---------- **/
export interface SignupPayload {
  email: string;
  password: string;
  name: string;  // API 명세에 맞게 수정
  inviteCode?: string;  // nullable이므로 optional
  selectedCategories?: number[];  // nullable이므로 optional
}

export interface SignupResponse {
  message: string;
  data: {
    id: number;
    email: string;
    name: string;
  };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  data: {
    status: string;
    code: string;
    message: string;
    result: {
      email: string;
      coupleId: number | null;
    };
  };
}

export interface ApiError {
  status: string;  // "400 BAD_REQUEST" 형태
  code: string;    // "4001", "4002" 등
  message: string;
  result: null;
}

/** ---------- 폼/클라이언트 레벨 ---------- **/
/**
 * 회원가입 폼 데이터
 * - UI에서 사용자가 입력하는 필드들
 */
export interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  inviteCode?: string;  // 초대코드는 선택사항
}

/**
 * 온보딩 체크리스트 데이터 (기존 명세와 다른 구조였다면 수정)
 * - 현재는 카테고리 선택만 있음
 */
export interface ChecklistData {
  selectedCategories: number[];  // [1, 2, 3] 형태
}

/**
 * 테마 선택 데이터 (로컬에만 저장)
 */
export interface ThemeData {
  selectedTheme: 'bright_day' | 'dark_night' | 'outdoor_wedding';
}

/**
 * 회원가입 시 최종 제출 데이터
 * - 폼 데이터 + 체크리스트 데이터
 */
export interface SignupData extends SignupFormData {
  checklistData?: ChecklistData;
}