package com.A606.hon_moon.user.dto;

import com.A606.hon_moon.user.entity.User;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponseDto {
    private Long id;
    private String name;
    private String email;
    private Long coupleId;

    public UserResponseDto(User user) {
        this.id = user.getId();
        this.name = user.getName();
        this.email = user.getEmail();
        this.coupleId = user.getCouple() != null ? user.getCouple().getId() : null;
    }
}
