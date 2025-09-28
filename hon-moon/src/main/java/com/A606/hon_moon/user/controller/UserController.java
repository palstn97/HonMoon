
package com.A606.hon_moon.user.controller;


import com.A606.hon_moon.checklist.service.ChecklistService;
import com.A606.hon_moon.global.auth.CustomUserDetails;
import com.A606.hon_moon.global.common.dto.APIResponse;
import com.A606.hon_moon.global.common.dto.ApiResponse_legacy;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.global.common.exception.UserException;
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
import org.springframework.transaction.annotation.Transactional;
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
    private final ChecklistService checklistService;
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
            saved = userService.saveUser(user);

            Map<String, Object> map =  new HashMap<>();
            try {
                map = apiUtil.postForSsafyMember("/member", payload); // SSAFY 금융망 userKey 발급요청
            } catch (HttpClientErrorException e) {
                Map<String, Object> errorMap = apiUtil.getErrorMap(e);
                String responseMessage = errorMap.get("responseMessage").toString();
                System.out.println(responseMessage);
                map = apiUtil.postForSsafyMember("/member/search", payload); // SSAFY 금융망 userKey 조회요청
            }
            if (map.get("userKey") != null ) {
                userKey = map.get("userKey").toString();
            }
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (HttpClientErrorException e) {
            Map<String, Object> errorMap = apiUtil.getErrorMap(e);
            String responseMessage = errorMap.get("responseMessage").toString();
            throw new BaseException(ErrorCode.SSAFY_USERKEY_ERROR, responseMessage);
        } catch (RuntimeException e) {
            e.getStackTrace();
            throw new RuntimeException(e);
        } finally {// userKey 발급 오류 시에도 커플 생성 되도록 finally에서 처리
            if (saved == null) {
                saved = userService.getUser(user.getEmail()).get();
            }
            // 초대코드 있는 경우, 커플 연동 처리
            if (user.getInviteCode() != null && !user.getInviteCode().isBlank()) {
                inviteService.acceptInvite(user.getInviteCode(), saved.getEmail(), user.getSelectedCategories());
            } else { // 초대코드 없는 경우
                // 커플 생성 및 DB 저장
                Couple couple = coupleService.createCouple(user, userKey);
                // 유저에 커플정보 저장
                saved.setCouple(couple);
                userService.saveUser(saved);

                // 체크리스트 생성
                coupleService.createCoupleChecklist(user.getSelectedCategories(), saved.getCouple().getId());
            }
            userResponseDto = new UserResponseDto(saved);

        }
        return APIResponse.ofSuccess(ErrorCode.CREATED, userResponseDto);
    }

    @GetMapping("/me")
    @Operation(summary = "정보 조회")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = UserResponseDto.class)))
    public APIResponse<?> getUser(@AuthenticationPrincipal CustomUserDetails userDetails) {
        String email = userDetails.getUsername();
        Optional<User> user = null;
        try {
            user = userService.getUser(email);
        } catch (BaseException e) {
            return APIResponse.ofFail(e.getErrorCode());
        } catch (RuntimeException e) {
            return APIResponse.ofFail(ErrorCode.INTERNAL_SERVER_ERROR);
        }
        return APIResponse.ofSuccess(ErrorCode.SUCCESS, user.map(u -> UserResponseDto.builder()
                        .id(u.getId())
                        .email(u.getEmail())
                        .build())
                .orElse(null));
    }

}
