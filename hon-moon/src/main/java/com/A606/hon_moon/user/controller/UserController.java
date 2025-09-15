
package com.A606.hon_moon.user.controller;

import com.A606.hon_moon.global.common.dto.ApiResponse;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.user.service.request.UserRequestDto;
import com.A606.hon_moon.user.service.response.UserResponseDto;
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

    // 회원가입
    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<?>> signup(@RequestBody UserRequestDto dto) {
//        userService.saveUser(dto);
//        return ResponseEntity
//                .status(HttpStatus.CREATED)
//                .body(ApiResponse.success(ErrorCode.CREATED));
        userService.saveUser(dto);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(ErrorCode.CREATED));
    }

    // 사용자 정보 조회
    @GetMapping("/{email}")
    public ResponseEntity<ApiResponse<?>> getUser(@PathVariable String email) {
        Optional<User> user = userService.getUser(email);
        UserResponseDto responseDto = UserResponseDto.from(user.get());

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, responseDto));
    }

}
