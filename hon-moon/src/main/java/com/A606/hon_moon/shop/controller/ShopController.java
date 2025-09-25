package com.A606.hon_moon.shop.controller;

import com.A606.hon_moon.shop.dto.VendorResponseDto;
import com.A606.hon_moon.shop.dto.ConfirmationResponseDto;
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

    @GetMapping("/vendors")
    public ResponseEntity<List<VendorResponseDto>> getVendors() {
        return ResponseEntity.ok(shopService.getVendors());
    }
<<<<<<< HEAD
=======


    @PostMapping("/vendors/{vendorId}/shortlist")
    public ResponseEntity<List<CartResponseDto>> addShortlist(@PathVariable("vendorId") Long vendorId,
                                                              @AuthenticationPrincipal CustomUserDetails userDetails) {
        List<CartResponseDto> updatedCart = shopService.addShortlist(userDetails.getCoupleId(), vendorId);
        return ResponseEntity.ok(updatedCart);
    }

    @DeleteMapping("/vendors/{vendorId}/shortlist")
    public ResponseEntity<List<CartResponseDto>> removeShortlist(@PathVariable("vendorId") Long vendorId,
                                                                 @AuthenticationPrincipal CustomUserDetails userDetails) {
        List<CartResponseDto> updatedCart = shopService.removeShortlist(userDetails.getCoupleId(), vendorId);
        return ResponseEntity.ok(updatedCart);
    }

    @GetMapping("/vendors/mine")
    public ResponseEntity<List<MyVendorResponseDto>> getMyVendors(@AuthenticationPrincipal CustomUserDetails userDetails) {
        List<MyVendorResponseDto> myVendors = shopService.getMyVendors(userDetails.getCoupleId());
        return ResponseEntity.ok(myVendors);
    }

    @PostMapping("/decisions")
    public ResponseEntity<Void> makeDecision(@RequestBody DecisionRequestDto decisionRequestDto,
                                           @AuthenticationPrincipal CustomUserDetails userDetails) {
        shopService.makeDecision(userDetails.getCoupleId(), decisionRequestDto);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/decisions/me")
    public ResponseEntity<List<ConfirmationResponseDto>> getMyConfirmations(@AuthenticationPrincipal CustomUserDetails userDetails) {
        List<ConfirmationResponseDto> myConfirmations = shopService.getConfirmations(userDetails.getCoupleId());
        return ResponseEntity.ok(myConfirmations);
    }
>>>>>>> shop-backup
}
