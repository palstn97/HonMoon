package com.A606.hon_moon.user.dto;

import lombok.*;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponseDto {
    private String email;
    private Long coupleId;
}
