package com.A606.hon_moon.shop.dto;

import com.A606.hon_moon.global.common.enums.Type;
import com.A606.hon_moon.shop.entity.Shop;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VendorResponseDto {
    private Long id;
    private Type type;
    private String name;
    private Integer price;
    private String information;

    public static VendorResponseDto from(Shop shop) {
        return VendorResponseDto.builder()
                .id(shop.getId())
                .type(shop.getType())
                .name(shop.getName())
                .price(shop.getPrice())
                .information(shop.getInformation())
                .build();
    }
}
