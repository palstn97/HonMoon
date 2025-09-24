package com.A606.hon_moon.global.common.exception;

import com.A606.hon_moon.global.common.enums.ErrorCode;

public class EntityNotFoundException extends BaseException {
    public EntityNotFoundException(ErrorCode errorCode) {
        super(errorCode);
    }
}
