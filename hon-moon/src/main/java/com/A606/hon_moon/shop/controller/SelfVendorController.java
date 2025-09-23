package com.A606.hon_moon.shop.controller;

import com.A606.hon_moon.global.auth.CustomUserDetails;
import com.A606.hon_moon.shop.dto.SelfVendorCreateRequestDto;
import com.A606.hon_moon.shop.dto.SelfVendorResponseDto;
import com.A606.hon_moon.shop.service.ShopService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/selfvendors")
@RequiredArgsConstructor
public class SelfVendorController {

    private final ShopService shopService;

    @PostMapping
    public ResponseEntity<SelfVendorResponseDto> createSelfVendor(@Valid @RequestBody SelfVendorCreateRequestDto request,
                                                                  @AuthenticationPrincipal CustomUserDetails userDetails) {
        SelfVendorResponseDto response = shopService.createSelfVendor(userDetails.getCoupleId(), request);
        return ResponseEntity.status(201).body(response);
    }
}
