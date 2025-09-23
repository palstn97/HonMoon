package com.A606.hon_moon.user.dto;

import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.UserException;
import com.A606.hon_moon.user.entity.User;
import lombok.*;

@Getter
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
    private Long[] selectedCategories;

    public void encodePassword(String encodedPassword) {
        if (this.password.equals(encodedPassword)) {
            throw new UserException(ErrorCode.PASSWORD_ENCODING_REQUIRED);
        }
        this.password = encodedPassword;
    }
}