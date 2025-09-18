/**
 * 커플 초대 코드를 랜덤으로 생성하는 유틸리티 함수
 * @returns {string} 8자리 영숫자 초대 코드 (예: ZN7CQ0XJ)
 */
export const generateInviteCode = (): string => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  
  for (let i = 0; i < 8; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  
  return result;
};

/**
 * 여러 개의 초대 코드를 한 번에 생성 (중복 체크 포함)
 * @param count 생성할 코드 개수
 * @returns {string[]} 중복되지 않는 초대 코드 배열
 */
export const generateMultipleInviteCodes = (count: number): string[] => {
  const codes = new Set<string>();
  
  while (codes.size < count) {
    codes.add(generateInviteCode());
  }
  
  return Array.from(codes);
};

/**
 * 초대 코드 유효성 검사
 * @param code 검사할 초대 코드
 * @returns {boolean} 유효한 코드인지 여부
 */
export const validateInviteCode = (code: string): boolean => {
  // 8자리 영숫자인지 확인
  const regex = /^[A-Z0-9]{8}$/;
  return regex.test(code);
};