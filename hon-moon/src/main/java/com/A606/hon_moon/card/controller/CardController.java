package com.A606.hon_moon.card.controller;

import com.A606.hon_moon.card.dto.CardReqeust;
import com.A606.hon_moon.card.repository.CardRepository;
import com.A606.hon_moon.card.service.CardService;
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
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/cards")
@RequiredArgsConstructor
public class CardController {

    private final CardService cardService;

    @PostMapping("/link")
    public APIResponse<?> linkCard(Long coupleId, @RequestBody CardReqeust cardReqeust) {

        cardService.linkCard(coupleId,cardReqeust);

        return APIResponse.ofSuccess(null);

    }

    @PostMapping("/recommend")
    public APIResponse<?> recommendCard(Long coupleId) {

        List<Map<String,Object>> cardList = cardService.recommendCard(coupleId);

        return APIResponse.ofSuccess(cardList);

    }


}
