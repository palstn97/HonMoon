package com.A606.hon_moon.user.service.request;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserRequestDto {
    private Long id;
    private String email;
    private String password;
}
