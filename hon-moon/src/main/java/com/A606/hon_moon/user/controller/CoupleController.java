
package com.A606.hon_moon.user.controller;

import com.A606.hon_moon.global.auth.AuthService;
import com.A606.hon_moon.global.auth.CustomUserDetails;
import com.A606.hon_moon.global.common.dto.APIResponse;
import com.A606.hon_moon.global.common.dto.ApiResponse_legacy;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.global.common.exception.CoupleException;
import com.A606.hon_moon.global.common.util.APIUtil;
import com.A606.hon_moon.global.common.util.JwtUtil;
import com.A606.hon_moon.user.dto.InviteRequestDto;
import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.dto.UserResponseDto;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.service.CoupleService;
import com.A606.hon_moon.user.service.InviteService;
import com.A606.hon_moon.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/couple")
@RequiredArgsConstructor
public class CoupleController {

    private final UserService userService;
    private final CoupleService coupleService;
    private final InviteService inviteService;
    private final JwtUtil jwtUtil;
    private final APIUtil apiUtil;

    // 초대 링크 생성
    @Operation(summary = "초대 코드 생성")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = String.class)))
    @PostMapping("/invite")
    public APIResponse<?> generateInviteCode(@RequestBody InviteRequestDto inviteRequestDto) {
<<<<<<< HEAD
        String inviteCode = null;
        try {
            User sender = userService.getUser(inviteRequestDto.getEmail()).orElseThrow(() -> new RuntimeException("사용자 없음")); // 사용자(sender)의 email로 사용자 조회
            inviteCode = inviteService.generateInviteCode(sender.getEmail()); // 사용자(sender)의 id값으로 초대코드 생성
        }  catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
=======
        User sender = userService.getUser(inviteRequestDto.getEmail()).orElseThrow(() -> new RuntimeException("사용자 없음")); // 사용자(sender)의 email로 사용자 조회
        String inviteCode = inviteService.generateInviteCode(sender.getEmail()); // 사용자(sender)의 id값으로 초대코드 생성
>>>>>>> shop-backup
        return APIResponse.ofSuccess(ErrorCode.CREATED, inviteCode);
    }

    // 초대 수락 및 커플 정보 수정, 수락한 사용자의 JWT 재발급(coupleId값 넣어서)
    @Operation(summary = "초대 수락")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(oneOf = {Void.class})))
    @PostMapping("/invite/accept/{inviteCode}")
    public APIResponse<?> acceptInvite(@PathVariable("inviteCode") String inviteCode, @RequestBody InviteRequestDto inviteRequestDto,
<<<<<<< HEAD
                                                              HttpServletResponse response) {
        Map<String, String> map = null;
        try {
            map = inviteService.acceptInvite(inviteCode, inviteRequestDto.getEmail());// 커플 연동 처리
        }  catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        // Access Token을 응답 헤더에 추가
//        response.addHeader(JwtUtil.AUTHORIZATION_HEADER, JwtUtil.BEARER_PREFIX + JwtUtil.BEARER_PREFIX+map.get("accessToken"));
//        // Refresh Token을 HTTP-only 쿠키에 추가
//        ResponseCookie refreshTokenCookie = ResponseCookie.from(JwtUtil.REFRESH_TOKEN_HEADER, map.get("refreshToken"))
//                .httpOnly(true)
//                .secure(true) // TODO: 개발 환경에서는 false로 설정하고, 운영 환경에서는 true로 설정
//                .path("/")
//                .sameSite("Lax") // "Strict"는 더 강력하나, 일부 cross-site 요청에 제약이 있을 수 있음
//                .maxAge(jwtUtil.getRefreshTokenExpiration() / 1000) // 밀리초를 초로 변환
//                .build();
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, map);//
=======
                                       HttpServletResponse response) {
        Map<String, String> map = inviteService.acceptInvite(inviteCode, inviteRequestDto.getEmail());// 커플 연동 처리

        // Access Token을 응답 헤더에 추가
        response.addHeader(JwtUtil.AUTHORIZATION_HEADER, JwtUtil.BEARER_PREFIX + JwtUtil.BEARER_PREFIX+map.get("accessToken"));
        // Refresh Token을 HTTP-only 쿠키에 추가
        ResponseCookie refreshTokenCookie = ResponseCookie.from(JwtUtil.REFRESH_TOKEN_HEADER, map.get("refreshToken"))
                .httpOnly(true)
                .secure(true) // TODO: 개발 환경에서는 false로 설정하고, 운영 환경에서는 true로 설정
                .path("/")
                .sameSite("Lax") // "Strict"는 더 강력하나, 일부 cross-site 요청에 제약이 있을 수 있음
                .maxAge(jwtUtil.getRefreshTokenExpiration() / 1000) // 밀리초를 초로 변환
                .build();
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, null);//
>>>>>>> shop-backup
    }

    // 커플 정보 조회
    @GetMapping("/me")
    @Operation(summary = "커플 정보 조회")
    @ApiResponse(responseCode = "200",
            content = @Content(
                    mediaType = "application/json",
                    array = @ArraySchema(schema = @Schema(implementation = UserResponseDto.class))
            )
    )
    public APIResponse<?> getCouple(@AuthenticationPrincipal  Authentication authentication) {
        List<UserResponseDto> coupleUserList = new ArrayList<>();
        try {
            String subject = authentication.getName(); // 여기서 JWT의 subject (userId)가 문자열로 들어옴
            Long coupleId = Long.parseLong(subject);     // Long으로 변환
            List<User> coupleUsers = userService.getUserListByCoupleId(coupleId).orElseThrow(() -> new RuntimeException("커플 정보 없음")); // 커플의 유저정보
            for (User coupleUser : coupleUsers) {
                coupleUserList.add(new UserResponseDto(coupleUser));
            }
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, coupleUserList);
    }
}
