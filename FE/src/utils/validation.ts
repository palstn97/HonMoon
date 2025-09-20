import { SignupFormData, ValidationErrors } from '../types/auth';

export const validateEmail = (email: string): string | undefined => {
  if (!email) {
    return '이메일을 입력해주세요.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return '올바른 이메일 형식을 입력해주세요.';
  }

  return undefined;
};

export const validatePassword = (password: string): string | undefined => {
  if (!password) {
    return '비밀번호를 입력해주세요.';
  }

  if (password.length < 8) {
    return '비밀번호는 8자 이상이어야 합니다.';
  }

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
    return '비밀번호는 대문자, 소문자, 숫자, 특수문자를 모두 포함해야 합니다.';
  }

  return undefined;
};

export const validateConfirmPassword = (password: string, confirmPassword: string): string | undefined => {
  if (!confirmPassword) {
    return '비밀번호 확인을 입력해주세요.';
  }

  if (password !== confirmPassword) {
    return '비밀번호가 일치하지 않습니다.';
  }

  return undefined;
};

export const validateName = (name: string): string | undefined => {
  if (!name) {
    return '이름을 입력해주세요.';
  }

  if (name.length < 2) {
    return '이름은 2자 이상이어야 합니다.';
  }

  const nameRegex = /^[가-힣a-zA-Z\s]+$/;
  if (!nameRegex.test(name)) {
    return '이름은 한글, 영문만 입력 가능합니다.';
  }

  return undefined;
};

export const validatePhone = (phone: string): string | undefined => {
  if (!phone) {
    return '전화번호를 입력해주세요.';
  }

  const phoneRegex = /^01[0-9]-?[0-9]{4}-?[0-9]{4}$/;
  if (!phoneRegex.test(phone.replace(/[^0-9]/g, ''))) {
    return '올바른 전화번호 형식을 입력해주세요. (예: 010-1234-5678)';
  }

  return undefined;
};

export const validateBirthDate = (birthDate: string): string | undefined => {
  if (!birthDate) {
    return '생년월일을 입력해주세요.';
  }

  const date = new Date(birthDate);
  const now = new Date();

  if (date > now) {
    return '미래 날짜는 선택할 수 없습니다.';
  }

  const minAge = new Date();
  minAge.setFullYear(now.getFullYear() - 14);

  if (date > minAge) {
    return '14세 이상만 가입 가능합니다.';
  }

  return undefined;
};

export const validateSignupForm = (formData: SignupFormData): ValidationErrors => {
  const errors: ValidationErrors = {};

  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(formData.password);
  if (passwordError) errors.password = passwordError;

  const confirmPasswordError = validateConfirmPassword(formData.password, formData.confirmPassword);
  if (confirmPasswordError) errors.confirmPassword = confirmPasswordError;

  const nameError = validateName(formData.name);
  if (nameError) errors.name = nameError;

  const phoneError = validatePhone(formData.phone);
  if (phoneError) errors.phone = phoneError;

  const birthDateError = validateBirthDate(formData.birthDate);
  if (birthDateError) errors.birthDate = birthDateError;

  if (!formData.agreeToTerms) {
    errors.agreeToTerms = '이용약관에 동의해주세요.';
  }

  if (!formData.agreeToPrivacy) {
    errors.agreeToPrivacy = '개인정보 처리방침에 동의해주세요.';
  }

  return errors;
};