package com.A606.hon_moon.shop.dto;

import com.A606.hon_moon.cart.entity.Cart;
import com.A606.hon_moon.cart.entity.SelfCart;
import com.A606.hon_moon.shop.entity.Shop;
import com.A606.hon_moon.global.common.enums.Type;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MyVendorResponseDto {
    private Long id;
    private boolean isSelf;
    private String name;
    private Type type;
    private Integer price;
    private String memo;

    public static MyVendorResponseDto fromCart(Cart cart) {
        Shop shop = cart.getShop();
        return MyVendorResponseDto.builder()
                .id(cart.getId())
                .isSelf(false)
                .name(shop.getName())
                .type(shop.getType())
                .price(shop.getPrice())
                .memo(cart.getMemo())
                .build();
    }

    public static MyVendorResponseDto fromSelfCart(SelfCart selfCart) {
        return MyVendorResponseDto.builder()
                .id(selfCart.getId())
                .isSelf(true)
                .name(selfCart.getName()) // SelfCart의 name 필드를 사용합니다.
                .type(selfCart.getType())
                .price(selfCart.getPrice())
                .memo(selfCart.getMemo())
                .build();
    }
}
