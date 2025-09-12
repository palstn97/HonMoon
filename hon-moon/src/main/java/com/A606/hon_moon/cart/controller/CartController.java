package com.A606.hon_moon.cart.controller;

import com.A606.hon_moon.global.common.Response.APIResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/carts")
@RequiredArgsConstructor
public class CartController {

    @GetMapping
    public APIResponse<?> getCarts(Long userId){



        return APIResponse.ofSuccess("");
    }

}
