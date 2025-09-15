package com.A606.hon_moon.user.service.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponseDto {
    private Long id;
    private String email;
    private Long coupleId;
}
