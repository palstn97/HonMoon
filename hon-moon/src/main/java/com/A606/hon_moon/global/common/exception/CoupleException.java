package com.A606.hon_moon.global.common.exception;

import com.A606.hon_moon.global.common.enums.ErrorCode;

public class CoupleException extends BaseException {
    
    public CoupleException(ErrorCode errorCode) {
        super(errorCode);
    }
    
    public CoupleException(ErrorCode errorCode, String message) {
        super(errorCode, message);
    }

    public CoupleException(ErrorCode errorCode, Throwable cause) {
        super(errorCode, cause);
    }
} 