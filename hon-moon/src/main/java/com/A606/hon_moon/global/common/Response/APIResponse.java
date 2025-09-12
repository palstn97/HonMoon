package com.A606.hon_moon.global.common.Response;

import com.A606.hon_moon.global.common.enums.ErrorCode;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

public class APIResponse<T> extends ResponseEntity<ApiBody<T>> {

    private APIResponse(HttpStatus status, ApiBody<T> body) {
        super(body, status);
    }

    public static <T> APIResponse<T> ofSuccess(T data) {
        return new APIResponse<>(HttpStatus.OK, new ApiBody<>( "성공", data));
    }

    public static <T> APIResponse<T> ofFail(ErrorCode errorCode) {
        return new APIResponse<>(errorCode.getStatus(),
                new ApiBody<>(errorCode.getMessage(), null));
    }
}
