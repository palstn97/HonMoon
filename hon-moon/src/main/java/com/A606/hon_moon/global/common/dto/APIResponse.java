package com.A606.hon_moon.global.common.dto;

import com.A606.hon_moon.global.common.enums.ErrorCode;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

public class APIResponse<T> extends ResponseEntity<ApiBody<T>> {

    private APIResponse(HttpStatus status, ApiBody<T> body) {
        super(body, status);
    }

    public static <T> APIResponse<T> ofSuccess(HttpStatus httpStatus,T data) {
        return new APIResponse<>(httpStatus, new ApiBody<>( "성공", data));
    }
    public static <T> APIResponse<T> ofSuccess(T data) {
        return new APIResponse<>(HttpStatus.OK, new ApiBody<>( "성공", data));
    }

    public static <T> APIResponse<T> ofSuccess(ErrorCode errorCode, T data) {
        return new APIResponse<>(HttpStatus.OK, new ApiBody<>( errorCode.getMessage(), data));
    }

    public static <T> APIResponse<T> ofSuccess(ErrorCode errorCode) {
        return new APIResponse<>(HttpStatus.OK, new ApiBody<>(errorCode.getMessage(), null));
    }

    public static <T> APIResponse<T> ofFail(ErrorCode errorCode) {
        return new APIResponse<>(errorCode.getHttpStatus(),
                new ApiBody<>(errorCode.getMessage(), null));
    }

    public static <T> APIResponse<T> ofFail(ErrorCode errorCode, String customMessage) {
        return new APIResponse<>(errorCode.getHttpStatus(),
                new ApiBody<>(customMessage, null));
    }
}
