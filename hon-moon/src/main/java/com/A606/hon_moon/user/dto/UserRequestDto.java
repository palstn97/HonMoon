package com.A606.hon_moon.user.dto;

import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.UserException;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserRequestDto {
    private Long id;
    private String email;
    private String name;
    private String password;
    private Long coupleId;
    private String inviteCode;

    public void encodePassword(String encodedPassword) {
        if (this.password.equals(encodedPassword)) {
            throw new UserException(ErrorCode.PASSWORD_ENCODING_REQUIRED);
        }

        this.password = encodedPassword;
    }
}