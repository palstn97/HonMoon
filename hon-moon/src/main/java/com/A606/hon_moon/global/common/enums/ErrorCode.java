package com.A606.hon_moon.global.common.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {
    // 정상응답 (1000번대)
    SUCCESS(HttpStatus.OK, "1000", "조회에 성공했습니다."),
    CREATED(HttpStatus.CREATED, "1000", "생성되었습니다."),
    UPDATED(HttpStatus.OK, "1000", "수정되었습니다."),
    DELETED(HttpStatus.NO_CONTENT, "1000", "삭제되었습니다."),

    // 회원 관련 성공 응답
    SIGNUP_SUCCESS(HttpStatus.CREATED, "1000", "회원가입에 성공하였습니다."),
    LOGIN_SUCCESS(HttpStatus.CREATED, "1000", "로그인에 성공하였습니다."),
    TOKEN_REFRESH_SUCCESS(HttpStatus.CREATED, "1000", "토큰 재발급에 성공했습니다."),
    MEMBER_UPDATE_SUCCESS(HttpStatus.NO_CONTENT, "1000", "내 정보 수정에 성공하였습니다."),
    MEMBER_INFO_SUCCESS(HttpStatus.OK, "1000", "내 정보 조회에 성공하였습니다."),
    EMAIL_AVAILABLE(HttpStatus.OK, "1000", "사용 가능한 이메일입니다."),
    EMAIL_UNAVAILABLE(HttpStatus.OK, "1000", "사용 불가능한 이메일입니다."),

    // 인증/회원 에러 (4000번대)
    INVALID_INPUT_VALUE(HttpStatus.BAD_REQUEST, "4001", "유효하지 않은 입력값입니다."),
    DUPLICATE_EMAIL(HttpStatus.CONFLICT, "4002", "이미 존재하는 이메일입니다."),
    INVALID_CARD(HttpStatus.BAD_REQUEST, "4014", "유효하지 않은 카드번호입니다."),
    INVALID_EMAIL(HttpStatus.BAD_REQUEST, "4003", "유효하지 않은 이메일입니다."),
    LOGIN_FAILED(HttpStatus.FORBIDDEN, "4004", "로그인에 실패하였습니다."),
    REFRESH_TOKEN_EXPIRED(HttpStatus.FORBIDDEN, "4007", "리프레시 토큰이 만료되었습니다."),
    INVALID_INPUT(HttpStatus.BAD_REQUEST, "4008", "잘못된 입력입니다."),
    PASSWORD_ENCODING_REQUIRED(HttpStatus.BAD_REQUEST, "4009", "비밀번호 암호화가 필요합니다."),
    INSECURE_PASSWORD(HttpStatus.BAD_REQUEST, "4010", "비밀번호는 8글자 이상이어야 합니다."),
    DUPLICATE_COUPLE(HttpStatus.CONFLICT, "4011", "매칭된 커플이 이미 존재합니다."),
    INVALID_COUPLE(HttpStatus.BAD_REQUEST, "4012", "매칭된 커플이 없습니다."),
    SSAFY_USERKEY_ERROR(HttpStatus.BAD_REQUEST, "4013", "SSAFY userKey 관련 오류입니다."),
    NOT_FOUND_SENDER(HttpStatus.BAD_REQUEST, "4014", "보낸 사람이 없습니다."),
    NOT_FOUND_RECEIVER(HttpStatus.BAD_REQUEST, "4015", "받는 사람이 없습니다."),
    EXPIRED_INVITE_CODE(HttpStatus.BAD_REQUEST, "4016", "유효하지 않거나 만료된 초대 코드입니다."),
<<<<<<< HEAD
    NOT_FOUND_COUPLE(HttpStatus.BAD_REQUEST, "4017", "해당 커플이 존재하지 않습니다."),

    // 카테고리, 체크리스트, 예산 에러 (5000번대)
    CATEGORY_ERROR(HttpStatus.BAD_REQUEST, "5001", "카테고리 관련 에러입니다."),
    CHECKLIST_ERROR(HttpStatus.BAD_REQUEST, "5002", "체크리스트 관련 에러입니다."),
    NOT_FOUND_CATEGORY_ERROR(HttpStatus.BAD_REQUEST, "5003", "해당 카테고리가 존재하지 않습니다."),
    NOT_FOUND_CHECKLIST_ERROR(HttpStatus.BAD_REQUEST, "5004", "해당 체크리스트가 존재하지 않습니다."),
    BUDGET_CHECKLIST_ERROR(HttpStatus.BAD_REQUEST, "5002", "해당 체크리스트의 예산이 이미 존재합니다."),
=======
    COUPLE_NOT_FOUND(HttpStatus.NOT_FOUND, "4014", "해당 커플을 찾을 수 없습니다."),
    SHOP_NOT_FOUND(HttpStatus.NOT_FOUND, "4015", "해당 업체를 찾을 수 없습니다."),
    CART_NOT_FOUND(HttpStatus.NOT_FOUND, "4016", "선택한 업체 정보를 찾을 수 없습니다."),
    SELF_CART_NOT_FOUND(HttpStatus.NOT_FOUND, "4017", "직접 등록한 업체 정보를 찾을 수 없습니다."),
    VENDOR_NOT_FOUND(HttpStatus.NOT_FOUND, "4018", "해당 이름의 업체를 찾을 수 없습니다."),
    DUPLICATE_VENDOR_NAME(HttpStatus.CONFLICT, "4019", "동일한 이름의 업체가 여러 개 존재합니다. ID로 지정해주세요."),
>>>>>>> shop-backup

    // 서버 에러 (9000번대)
    INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "9000", "내부 서버 에러입니다."),

    // 기타 에러 (8000번대)
    INVALID_TYPE_VALUE(HttpStatus.BAD_REQUEST, "8001", "잘못된 타입의 값입니다."),
    METHOD_NOT_ALLOWED(HttpStatus.METHOD_NOT_ALLOWED, "8002", "지원하지 않는 HTTP 메서드입니다."),
    HANDLE_ACCESS_DENIED(HttpStatus.FORBIDDEN, "8003", "접근이 거부되었습니다."),
    UNAUTHORIZED(HttpStatus.UNAUTHORIZED, "8004", "인증이 필요합니다."),
    SSAFY_API_ERROR(HttpStatus.BAD_REQUEST, "8005", "SSAFY API 관련 오류입니다.");


    private final HttpStatus httpStatus;
    private final String code;
    private final String message;
} 