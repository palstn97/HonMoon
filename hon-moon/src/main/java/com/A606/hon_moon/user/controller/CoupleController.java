
package com.A606.hon_moon.user.controller;

import com.A606.hon_moon.global.auth.CustomUserDetails;
import com.A606.hon_moon.global.common.dto.ApiResponse_legacy;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.global.common.exception.CoupleException;
import com.A606.hon_moon.global.common.util.APIUtil;
import com.A606.hon_moon.global.common.util.JwtUtil;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.service.CoupleService;
import com.A606.hon_moon.user.service.InviteService;
import com.A606.hon_moon.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;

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
    @PostMapping("/invite")
    public ResponseEntity<ApiResponse_legacy<?>> generateInviteCode(long userId) {
//        long coupleId = userDetails.getCoupleId();
        User sender = userService.getUser(userId).orElseThrow(() -> new RuntimeException("사용자 없음")); // 사용자(sender)의 id로 사용자 조회
        String inviteCode = inviteService.generateInviteCode(sender.getId()); // 사용자(sender)의 id값으로 초대코드 생성

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse_legacy.success(ErrorCode.CREATED, inviteCode));
    }

    // 초대 수락 및 커플 정보 수정, 수락한 사용자의 JWT 재발급(coupleId값 넣어서)
    @GetMapping("/invite/accept/{inviteCode}")
    public ResponseEntity<ApiResponse_legacy<?>> acceptInvite(@PathVariable("inviteCode") String inviteCode, long userId) {
//        long userId = userDetails.getId();
        String generatedToken = JwtUtil.BEARER_PREFIX+inviteService.acceptInvite(inviteCode, userId); // 커플 연동 처리 및 receiver의 JWT 재발급

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse_legacy.success(ErrorCode.CREATED, generatedToken)); // 재발급된 JWT 리턴 -> 프론트에서 JWT 바꿔서 저장하기
    }

    // 커플 정보 조회
    @GetMapping("/me")
    public ResponseEntity<ApiResponse_legacy<?>> getCouple(@AuthenticationPrincipal CustomUserDetails userDetails) {
        Long coupleId = userDetails.getCoupleId();
//        if (coupleId == null) { // JWT에 coupleId가 없는 경우, DB에서 조회
//            User loginUser = userService.getUser(userDetails.getId()).orElseThrow(() -> new RuntimeException("사용자 없음"));
//            coupleId = loginUser.getCouple().getId();
//            if(coupleId == null) throw new CoupleException(ErrorCode.INVALID_COUPLE); // 해당 사용자 아이디에 연동된 커플 정보가 없는 경우 exception 처리
//        }

//        String loginUserEmail = userDetails.getUsername(); // 로그인 유저의 이메일
        List<User> coupleUsers = userService.getUserListByCoupleId(coupleId).orElseThrow(() -> new RuntimeException("커플 정보 없음")); // 커플의 유저정보
//        Map<String, UserResponseDto> map = new HashMap<String, UserResponseDto>();
//        for  (User coupleUser : coupleUsers) {
//            map.put(!loginUserEmail.equals(coupleUser.getEmail())? "partner" : "me", UserResponseDto.from(coupleUser)); // key값 로그인 유저면 me, 상대방이면 partner
//        }
//        return ResponseEntity
//                .status(HttpStatus.OK)
//                .body(ApiResponse.success(ErrorCode.SUCCESS, map)); //key값 로그인 유저면 me, 상대방이면 partner으로 UserResponseDto 값 담아서 리턴
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse_legacy.success(ErrorCode.SUCCESS, coupleUsers));
    }
}
