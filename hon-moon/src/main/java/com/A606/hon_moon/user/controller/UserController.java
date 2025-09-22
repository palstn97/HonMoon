
package com.A606.hon_moon.user.controller;


import com.A606.hon_moon.global.auth.CustomUserDetails;
import com.A606.hon_moon.global.common.dto.APIResponse;
import com.A606.hon_moon.global.common.dto.ApiResponse_legacy;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.global.common.util.APIUtil;
import com.A606.hon_moon.global.common.util.JwtUtil;
import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.dto.UserResponseDto;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.service.CoupleService;
import com.A606.hon_moon.user.service.InviteService;
import com.A606.hon_moon.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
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
    private final CoupleService coupleService;
    private final InviteService inviteService;
    private final APIUtil apiUtil;

    // 회원가입
    @PostMapping("/signup")
    @Operation(summary = "회원가입")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = UserResponseDto.class)))
    public APIResponse<?> signup(@RequestBody UserRequestDto user) {
        Map<String,Object> payload = new HashMap<>();
        payload.put("userId", user.getEmail());
        User saved = null;
        UserResponseDto userResponseDto = null;
        String userKey = null;
        try {
            Map<String, Object> map = apiUtil.postForSsafyMember("/member", payload); // SSAFY 금융망 userKey 발급요청
            userKey = map.get("userKey").toString();
        } catch (HttpClientErrorException e) {
            Map<String, Object> errorMap = apiUtil.getErrorMap(e);
            String responseMessage = errorMap.get("responseMessage").toString();
            throw new BaseException(ErrorCode.SSAFY_USERKEY_ERROR, responseMessage);
        } finally {// userKey 발급 오류 시에도 회원가입 되도록 finally에서 user 저장
            saved = userService.saveUser(user);
            Couple couple = coupleService.createCouple(user, userKey); // 커플 생성 및 DB 저장
            saved.setCouple(couple);
            userService.saveUser(saved); // 유저에 커플정보 저장
            if (user.getInviteCode() != null && !user.getInviteCode().isBlank()) { // 초대코드 있는 경우
                inviteService.acceptInvite(user.getInviteCode(), saved.getEmail()); // 커플 연동 처리
            }
            userResponseDto = UserResponseDto.builder()
                    .id(saved.getId())
                    .email(saved.getEmail())
                    .build();
            return APIResponse.ofSuccess(ErrorCode.CREATED, userResponseDto);
        }
    }

    @GetMapping("/me")
    @Operation(summary = "정보 조회")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = UserResponseDto.class)))
    public APIResponse<?> getUser(@AuthenticationPrincipal CustomUserDetails userDetails) {
        String email = userDetails.getUsername();
        Optional<User> user = userService.getUser(email);
//        return ResponseEntity
//                .status(HttpStatus.OK)
//                .body(ApiResponse_legacy.success(ErrorCode.SUCCESS, user.map(u -> UserResponseDto.builder()
//                                .id(u.getId())
//                                .email(u.getEmail())
//                                .build())
//                        .orElse(null)));
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, user.map(u -> UserResponseDto.builder()
                        .id(u.getId())
                        .email(u.getEmail())
                        .build())
                .orElse(null));
    }

}
