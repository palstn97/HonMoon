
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
    public APIResponse<?> generateInviteCode(@RequestBody UserRequestDto userRequestDto) {
//        long coupleId = userDetails.getCoupleId();
        User sender = userService.getUser(userRequestDto.getEmail()).orElseThrow(() -> new RuntimeException("사용자 없음")); // 사용자(sender)의 email로 사용자 조회
        String inviteCode = inviteService.generateInviteCode(sender.getEmail()); // 사용자(sender)의 id값으로 초대코드 생성
//        return ResponseEntity
//                .status(HttpStatus.CREATED)
//                .body(ApiResponse_legacy.success(ErrorCode.CREATED, inviteCode));
        return APIResponse.ofSuccess(ErrorCode.CREATED, inviteCode);
    }

    // 초대 수락 및 커플 정보 수정, 수락한 사용자의 JWT 재발급(coupleId값 넣어서)
    @Operation(summary = "초대 수락")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(oneOf = {Void.class})))
    @PostMapping("/invite/accept/{inviteCode}")
    public APIResponse<?> acceptInvite(@PathVariable("inviteCode") String inviteCode, @RequestBody UserRequestDto userRequestDto,
                                                              HttpServletResponse response) {
//        long userId = userDetails.getId();
        Map<String, String> map = inviteService.acceptInvite(inviteCode, userRequestDto.getEmail());// 커플 연동 처리

        // Access Token을 응답 헤더에 추가 (Bearer 접두사는 한 번만 붙임)
        response.addHeader(JwtUtil.AUTHORIZATION_HEADER, JwtUtil.BEARER_PREFIX + map.get("accessToken"));
        // Refresh Token을 HTTP-only 쿠키에 추가
        ResponseCookie refreshTokenCookie = ResponseCookie.from(JwtUtil.REFRESH_TOKEN_HEADER, map.get("refreshToken"))
                .httpOnly(true)
                .secure(true) // TODO: 개발 환경에서는 false로 설정하고, 운영 환경에서는 true로 설정
                .path("/")
                .sameSite("Lax") // "Strict"는 더 강력하나, 일부 cross-site 요청에 제약이 있을 수 있음
                .maxAge(jwtUtil.getRefreshTokenExpiration() / 1000) // 밀리초를 초로 변환
                .build();
        // 응답 헤더에 Set-Cookie 헤더를 추가하여 클라이언트에 쿠키를 설정
//        response.addHeader(HttpHeaders.SET_COOKIE, refreshTokenCookie.toString());
//        return ResponseEntity
//                .status(HttpStatus.CREATED)
//                .body(ApiResponse_legacy.success(ErrorCode.CREATED)); // 재발급된 JWT 리턴 -> 프론트에서 JWT 바꿔서 저장하기
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, null);//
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
    public APIResponse<?> getCouple() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String subject = authentication.getName(); // 여기서 JWT의 subject (userId)가 문자열로 들어옴
        Long coupleId = Long.parseLong(subject);     // Long으로 변환
//        if (coupleId == null) { // JWT에 coupleId가 없는 경우, DB에서 조회
//            User loginUser = userService.getUser(userDetails.getId()).orElseThrow(() -> new RuntimeException("사용자 없음"));
//            coupleId = loginUser.getCouple().getId();
//            if(coupleId == null) throw new CoupleException(ErrorCode.INVALID_COUPLE); // 해당 사용자 아이디에 연동된 커플 정보가 없는 경우 exception 처리
//        }

//        String loginUserEmail = userDetails.getUsername(); // 로그인 유저의 이메일
        List<User> coupleUsers = userService.getUserListByCoupleId(coupleId).orElseThrow(() -> new RuntimeException("커플 정보 없음")); // 커플의 유저정보
        List<UserResponseDto> coupleUserList = new ArrayList<>();
        for (User coupleUser : coupleUsers) {
            coupleUserList.add(UserResponseDto.from(coupleUser));
        }

//        Map<String, UserResponseDto> map = new HashMap<String, UserResponseDto>();
//        for  (User coupleUser : coupleUsers) {
//            map.put(!loginUserEmail.equals(coupleUser.getEmail())? "partner" : "me", UserResponseDto.from(coupleUser)); // key값 로그인 유저면 me, 상대방이면 partner
//        }
//        return ResponseEntity
//                .status(HttpStatus.OK)
//                .body(ApiResponse.success(ErrorCode.SUCCESS, map)); //key값 로그인 유저면 me, 상대방이면 partner으로 UserResponseDto 값 담아서 리턴
//        return ResponseEntity
//                .status(HttpStatus.OK)
//                .body(ApiResponse_legacy.success(ErrorCode.SUCCESS, coupleUsers));
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, coupleUserList);
    }
}
