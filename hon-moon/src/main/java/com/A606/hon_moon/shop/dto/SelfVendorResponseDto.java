package com.A606.hon_moon.shop.dto;

import com.A606.hon_moon.cart.entity.SelfCart;
import com.A606.hon_moon.global.common.enums.Type;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SelfVendorResponseDto {
    private Long id;
    private Type type;
    private String name;
    private Integer price;
    private String memo;

    public static SelfVendorResponseDto from(SelfCart selfCart) {
        return SelfVendorResponseDto.builder()
                .id(selfCart.getId())
                .type(selfCart.getType())
                .name(selfCart.getShopName())
                .price(selfCart.getPrice())
                .memo(selfCart.getMemo())
                .build();
    }
}
