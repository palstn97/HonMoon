package com.A606.hon_moon.card.controller;

import com.A606.hon_moon.global.common.Response.APIResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/cards")
@RequiredArgsConstructor
public class CardController {

    @GetMapping
    public APIResponse<?> getCarts(Long coupleId){

        return APIResponse.ofSuccess("");
    }

}
