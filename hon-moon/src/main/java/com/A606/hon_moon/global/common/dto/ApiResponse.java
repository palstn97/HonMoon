package com.A606.hon_moon.global.common.dto;

import com.A606.hon_moon.common.exception.ErrorCode;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponse<T> {
    private String status;
    private String code;
    private String message;
    private T result;

    public static <T> ApiResponse<T> success(T result) {
        return ApiResponse.<T>builder()
                .status("SUCCESS")
                .code("200")
                .message("요청이 성공적으로 처리되었습니다.")
                .result(result)
                .build();
    }

    // ErrorCode, T를 인자로 받아 code와 message, result를 설정
    public static <T> ApiResponse<T> success(com.A606.hon_moon.common.exception.ErrorCode errorCode) {
        return ApiResponse.<T>builder()
                .status(String.valueOf(errorCode.getHttpStatus()))
                .code(errorCode.getCode()) // ErrorCode에서 code 가져오기 (예: "1000")
                .message(errorCode.getMessage()) // ErrorCode에서 message 가져오기 (예: "로그인에 성공하였습니다.")
                .result(null)
                .build();
    }

    // ErrorCode, T를 인자로 받아 code와 message, result를 설정
    public static <T> ApiResponse<T> success(com.A606.hon_moon.common.exception.ErrorCode errorCode, T result) {
        return ApiResponse.<T>builder()
                .status(String.valueOf(errorCode.getHttpStatus()))
                .code(errorCode.getCode()) // ErrorCode에서 code 가져오기 (예: "1000")
                .message(errorCode.getMessage()) // ErrorCode에서 message 가져오기 (예: "로그인에 성공하였습니다.")
                .result(result)
                .build();
    }

    // ErrorCode를 인자로 받아 code와 message를 설정
    public static ApiResponse<Object> error(com.A606.hon_moon.common.exception.ErrorCode errorCode) { // T result를 받지 않고, result는 null로 고정
        return ApiResponse.builder() // <Object>는 추론되므로 생략 가능
                .status(String.valueOf(errorCode.getHttpStatus()))
                .code(errorCode.getCode()) // ErrorCode에서 code 가져오기 (예: "4004")
                .message(errorCode.getMessage()) // ErrorCode에서 message 가져오기 (예: "로그인 되지 않았습니다.")
                .result(null)
                .build();
    }

    // ErrorCode, T를 인자로 받아 code와 message, result를 설정
    public static <T> ApiResponse<T> error(ErrorCode errorCode, T result) {
        return ApiResponse.<T>builder()
                .status(String.valueOf(errorCode.getHttpStatus()))
                .code(errorCode.getCode()) // ErrorCode에서 code 가져오기 (예: "4004")
                .message(errorCode.getMessage()) // ErrorCode에서 message 가져오기 (예: "로그인 되지 않았습니다.")
                .result(result)
                .build();
    }
}