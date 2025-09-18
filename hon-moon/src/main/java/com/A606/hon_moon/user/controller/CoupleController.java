
package com.A606.hon_moon.user.controller;

import com.A606.hon_moon.global.common.dto.ApiResponse;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.global.common.exception.CoupleException;
import com.A606.hon_moon.global.common.util.APIUtil;
import com.A606.hon_moon.global.common.util.JwtUtil;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.service.CoupleService;
import com.A606.hon_moon.user.service.InviteService;
import com.A606.hon_moon.user.service.UserService;
import com.A606.hon_moon.user.dto.UserResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
    public ResponseEntity<ApiResponse<?>> generateInviteCode(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        String token = jwtUtil.resolveToken(authHeader); // 헤더의 JWT에서 token 추출
        long id = jwtUtil.getId(token); // JwtUtil로 사용자(sender)의 id 추출
        User sender = userService.getUser(id).orElseThrow(() -> new RuntimeException("사용자 없음")); // 사용자(sender)의 id로 사용자 조회
        String inviteCode = inviteService.generateInviteCode(sender.getId()); // 사용자(sender)의 id값으로 초대코드 생성

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(ErrorCode.CREATED, inviteCode));
    }

    // 초대 수락 및 커플 정보 수정, 수락한 사용자의 JWT 재발급(coupleId값 넣어서)
    @GetMapping("/invite/accept/{inviteCode}")
    public ResponseEntity<ApiResponse<?>> acceptInvite(@PathVariable("inviteCode") String inviteCode, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {// 로그인 안 된(JWT 없는) 경우
            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(ApiResponse.error(ErrorCode.LOGIN_FAILED, "/login?requestUrl=/api/couple/invite/accept/" + inviteCode));
            // 로그인 후 바로 초대코드로 응답보낼 수 있도록 requestUrl 담아서 리턴
        }

        // 로그인 된(JWT 있는) 경우
        String token = jwtUtil.resolveToken(authHeader);
        long id = jwtUtil.getId(token); // JwtUtil로 id 추출
        String generatedToken = JwtUtil.BEARER_PREFIX+inviteService.acceptInvite(inviteCode, id); // 커플 연동 처리 및 receiver의 JWT 재발급

        //TODO 커플 계좌, 카드 생성(SSAFY 금융망 API 사용-APIUtil)
//        Map<String,Object> payload = new HashMap<>();
//        payload.put("withdrawalAccountNo", "0011541149756547"+id); // 출금계좌번호 - 임의로
//        payload.put("accountTypeUniqueNo", "003-2-67718ffc"); // 상품고유번호 - 임의로
//        payload.put("depositBalance", "80000000"); // 가입금액
//        try {
//            Map<String, Object> res = apiUtil.getResponseMap(apiUtil.post("deposit/createDepositAccount", payload)); // SSAFY 금융망에 예금계좌 생성 요청
//
//        } catch (HttpClientErrorException e) {
//            Map<String, Object> errorMap = apiUtil.getErrorMap(e);
//            String responseMessage = errorMap.get("responseMessage").toString();
//            throw new BaseException(ErrorCode.SSAFY_USERKEY_ERROR, responseMessage);
//        }

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(ErrorCode.CREATED, generatedToken)); // 재발급된 JWT 리턴 -> 프론트에서 JWT 바꿔서 저장하기
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<?>> getCouple(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        String token = jwtUtil.resolveToken(authHeader);
        Long coupleId = jwtUtil.getCoupleId(token); // JwtUtil로 coupleId 추출
        if (coupleId == null) { // JWT에 coupleId가 없는 경우, DB에서 조회
            User loginUser = userService.getUser(jwtUtil.getId(token)).orElseThrow(() -> new RuntimeException("사용자 없음"));
            coupleId = loginUser.getCouple().getId();
            if(coupleId == null) throw new CoupleException(ErrorCode.INVALID_COUPLE); // 해당 사용자 아이디에 연동된 커플 정보가 없는 경우 exception 처리
        }

        String loginUserEmail = jwtUtil.getEmail(token); // 로그인 유저의 이메일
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
                .body(ApiResponse.success(ErrorCode.SUCCESS, coupleUsers));
    }
}
