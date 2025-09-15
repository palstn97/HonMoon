
package com.A606.hon_moon.user.controller;


import com.A606.hon_moon.global.common.dto.ApiResponse;
import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.dto.UserResponseDto;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;


    @PostMapping("/signup")
    public UserResponseDto signup(@RequestBody UserRequestDto user) {
        User saved = userService.saveUser(user);
        return UserResponseDto.builder()
                .id(saved.getId())
                .email(saved.getEmail())
                .build();
    }

    @GetMapping("/{email}")
    public UserResponseDto getUser(@PathVariable String email) {
        Optional<User> user = userService.getUser(email);
        return user.map(u -> UserResponseDto.builder()
                        .id(u.getId())
                        .email(u.getEmail())
                        .build())
                   .orElse(null);
    }

}
