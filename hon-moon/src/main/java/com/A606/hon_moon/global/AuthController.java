package com.A606.hon_moon.global.auth;

import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.dto.UserResponseDto;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.service.UserService;
import com.A606.hon_moon.global.common.config.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @PostMapping("/signup")
    public String signup(@RequestBody UserRequestDto dto) {
        if (userService.getUser(dto.getEmail()).isPresent()) {
            return "이미 존재하는 이메일입니다.";
        }
        User user = User.builder()
                .email(dto.getEmail())
                .password(passwordEncoder.encode(dto.getPassword()))
                .build();
        userService.saveUser(user);
        return "회원가입 완료";
    }

    @PostMapping("/login")
    public String login(@RequestBody UserRequestDto dto) {
        return userService.getUser(dto.getEmail())
                .filter(u -> passwordEncoder.matches(dto.getPassword(), dto.getPassword()))
                .map(u -> JwtUtil.generateToken(u.getEmail()))
                .orElse("로그인 실패");
    }

    @GetMapping("/{username}")
    public UserResponseDto getUser(@PathVariable String email) {
        Optional<User> user = userService.getUser(email);
        return user.map(u -> UserResponseDto.builder()
                        .id(u.getId())
                        .email(u.getEmail())
                        .createdAt(u.getCreatedAt())
                        .updatedAt(u.getUpdatedAt())
                        .build())
                .orElse(null);
    }
}
