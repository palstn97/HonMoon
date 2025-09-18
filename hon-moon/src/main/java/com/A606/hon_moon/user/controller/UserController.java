
package com.A606.hon_moon.user.controller;


import com.A606.hon_moon.global.common.dto.ApiResponse;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.global.common.util.APIUtil;
import com.A606.hon_moon.global.common.util.JwtUtil;
import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.dto.UserResponseDto;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.service.InviteService;
import com.A606.hon_moon.user.service.UserService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.type.TypeReference;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final InviteService inviteService;
    private final APIUtil apiUtil;
    private final JwtUtil jwtUtil;

    // 회원가입
    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<?>> signup(@RequestBody UserRequestDto user) {
        Map<String,Object> payload = new HashMap<>();
        payload.put("userId", user.getEmail());
        User saved = null;
        try {
            apiUtil.getResponseMap(apiUtil.postForSsafyMember("/member", payload)); // SSAFY 금융망 userKey 발급요청
        } catch (HttpClientErrorException e) {
            Map<String, Object> errorMap = apiUtil.getErrorMap(e);
            String responseMessage = errorMap.get("responseMessage").toString();
            throw new BaseException(ErrorCode.SSAFY_USERKEY_ERROR, responseMessage);
        } finally {// userKey 발급 오류 시에도 회원가입 되도록 finally에서 user 저장
            saved = userService.saveUser(user); 
            if (user.getInviteCode() != null && !user.getInviteCode().isBlank()) { // 초대코드 있는 경우
                inviteService.acceptInvite(user.getInviteCode(), saved.getId()); // 커플 연동 처리
            }
        }
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(ErrorCode.CREATED, UserResponseDto.builder()
                        .id(saved.getId())
                        .email(saved.getEmail())
                        .build()));

    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<?>> getUser(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        String email = jwtUtil.getEmail(jwtUtil.resolveToken(authHeader));
        Optional<User> user = userService.getUser(email);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, user.map(u -> UserResponseDto.builder()
                                .id(u.getId())
                                .email(u.getEmail())
                                .build())
                        .orElse(null)));
    }

}
