package com.A606.hon_moon.shop.controller;

import com.A606.hon_moon.shop.dto.VendorResponseDto;
import com.A606.hon_moon.shop.service.ShopService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/vendors")
@RequiredArgsConstructor
public class ShopController {

    private final ShopService shopService;

    @GetMapping
    public ResponseEntity<List<VendorResponseDto>> getVendors() {
        return ResponseEntity.ok(shopService.getVendors());
    }
}
