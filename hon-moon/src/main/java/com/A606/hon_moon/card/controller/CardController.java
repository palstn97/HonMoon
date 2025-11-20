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
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cards")
@RequiredArgsConstructor
public class CardController {

    private final CardService cardService;

    @PostMapping("/link")
    @Operation(summary = "카드 연동")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(oneOf = {Void.class})))
    public APIResponse<?> linkCard(@AuthenticationPrincipal Authentication authentication, @RequestBody CardReqeust cardReqeust) {
        Long coupleId = Long.parseLong(authentication.getName());

        cardService.linkCard(coupleId,cardReqeust);

        return APIResponse.ofSuccess(null);

    }

    @GetMapping("/recommend")
    @Operation(summary = "카드 추천")
    @ApiResponse(responseCode = "200",
            content = @Content(
                    mediaType = "application/json",
                    array = @ArraySchema(schema = @Schema(implementation = Map.class))
            )
    )
    public APIResponse<?> recommendCard(@AuthenticationPrincipal Authentication authentication) {
        Long coupleId = Long.parseLong(authentication.getName());
        List<Map<String,Object>> cardList = cardService.recommendCard(coupleId);

        return APIResponse.ofSuccess(cardList);
    }

    @GetMapping("/transactions")
    @Operation(summary = "거래 내역")
    @ApiResponse(responseCode = "200",
            content = @Content(
                    mediaType = "application/json",
                    array = @ArraySchema(schema = @Schema(implementation = Map.class))
            )
    )
    public APIResponse<?> transactions(@AuthenticationPrincipal Authentication authentication) {

        Long coupleId = Long.parseLong(authentication.getName());
        List<Map<String,Object>> transactionList = cardService.recommendCard(coupleId);

        return APIResponse.ofSuccess(transactionList);
    }


}
