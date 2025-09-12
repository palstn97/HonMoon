package com.A606.hon_moon.card.controller;

import com.A606.hon_moon.global.common.Response.APIResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.repository.query.Param;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/cards")
@RequiredArgsConstructor
public class CardController {

    @PostMapping("/add")
    public APIResponse<?> addCard(Long coupleId, String userKey, @Param("cardNo") String cardNo){


        return APIResponse.ofSuccess("");
    }

    @GetMapping
    public APIResponse<?> getCardInfo(Long coupleId){

        return APIResponse.ofSuccess("");
    }

}
