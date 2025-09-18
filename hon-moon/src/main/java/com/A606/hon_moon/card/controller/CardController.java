package com.A606.hon_moon.card.controller;

import com.A606.hon_moon.global.common.dto.APIResponse;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.dto.UserResponseDto;
import com.A606.hon_moon.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/cards")
@RequiredArgsConstructor
public class CardController {

    @GetMapping("/link")
    public APIResponse<?> linkCard(@PathVariable("cardNo") String cardNo) {





        return APIResponse.ofSuccess(null);
    }


}
