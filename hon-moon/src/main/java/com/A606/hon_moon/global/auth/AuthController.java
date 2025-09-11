package com.A606.hon_moon.global.auth;

import com.A606.hon_moon.common.dto.ApiResponse;
import com.A606.hon_moon.common.exception.ErrorCode;
import com.A606.hon_moon.user.service.request.LoginRequestDto;
import com.A606.hon_moon.user.service.request.UserRequestDto;
import com.A606.hon_moon.user.service.response.LoginResponseDto;
import com.A606.hon_moon.user.service.response.UserResponseDto;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.service.UserService;
import com.A606.hon_moon.global.common.config.JwtUtil;
import com.A606.hon_moon.common.util.JwtUtil;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor  // final 필드들을 주입받는 생성자 자동 생성
public class AuthController {

    private final UserService userService;
    private final BCryptPasswordEncoder passwordEncoder;
    private final AuthService authService;
    private final JwtUtil jwtUtil; // Refresh Token 만료 시간 조회를 위해 JwtUtil 주입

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
    public ResponseEntity<ApiResponse<LoginResponseDto>> login(
            @Valid @RequestBody LoginRequestDto loginRequestDto,
            HttpServletResponse response
    ) {
        // 1. AuthService를 통해 로그인 및 토큰 생성 로직을 호출
        AuthService.LoginResult loginResult = authService.login(
                loginRequestDto.getEmail(),
                loginRequestDto.getPassword()
        );

        // 2. Access Token을 응답 헤더에 추가
        //    형식: Authorization: Bearer <액세스 토큰>
        response.addHeader(JwtUtil.AUTHORIZATION_HEADER, JwtUtil.BEARER_PREFIX + loginResult.accessToken());

        // 3. Refresh Token을 HTTP-only 쿠키에 추가
        //    HTTP-only: JavaScript에서 쿠키 접근 불가 (XSS 공격 방어)
        //    Secure: HTTPS 통신에서만 전송 (운영 환경 필수)
        //    Path: 쿠키 유효 경로 (루트 경로로 설정하여 모든 경로에서 유효)
        //    SameSite: CSRF 공격 방어 (Lax, Strict, None)
        //    MaxAge: 쿠키 만료 시간 (초 단위)
        ResponseCookie refreshTokenCookie = ResponseCookie.from(JwtUtil.REFRESH_TOKEN_HEADER, loginResult.refreshToken())
                .httpOnly(true)
                .secure(true) // TODO: 개발 환경에서는 false로 설정하고, 운영 환경에서는 true로 설정
                .path("/")
                .sameSite("Lax") // "Strict"는 더 강력하나, 일부 cross-site 요청에 제약이 있을 수 있음
                .maxAge(jwtUtil.getRefreshTokenExpiration() / 1000) // 밀리초를 초로 변환
                .build();

        // 응답 헤더에 Set-Cookie 헤더를 추가하여 클라이언트에 쿠키를 설정
        response.addHeader(HttpHeaders.SET_COOKIE, refreshTokenCookie.toString());

        // 사용자 이름 반환
        LoginResponseDto responseDto = LoginResponseDto.builder()
                .email(loginResult.email())
                .coupleId(loginResult.coupleId())
                .build();

        // 4. 공통 응답 시스템(ApiResponse)을 사용하여 성공 응답을 반환 (HTTP 200 OK)
        return ResponseEntity
                .status(ErrorCode.LOGIN_SUCCESS.getHttpStatus())
                .body(ApiResponse.success(ErrorCode.LOGIN_SUCCESS,responseDto));
    }

    @GetMapping("/{email}")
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
