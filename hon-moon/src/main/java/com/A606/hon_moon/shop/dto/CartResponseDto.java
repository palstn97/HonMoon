package com.A606.hon_moon.shop.dto;

import com.A606.hon_moon.global.common.enums.Type;
import com.A606.hon_moon.cart.entity.Cart;
import com.A606.hon_moon.shop.entity.Shop;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Getter;

@Getter
public class CartResponseDto {

    @JsonProperty("id")
    private final Long cartId;

    @JsonProperty("shop_id")
    private final Long shopId;

    private final String memo;

    private final Type type;

    private final String name;

    private final Integer price;

    private final String information;

    @Builder
    public CartResponseDto(Long cartId, Long shopId, String memo, Type type, String name, Integer price, String information) {
        this.cartId = cartId;
        this.shopId = shopId;
        this.memo = memo;
        this.type = type;
        this.name = name;
        this.price = price;
        this.information = information;
    }

    public static CartResponseDto from(Cart cart) {
        Shop shop = cart.getShop();
        return CartResponseDto.builder()
                .cartId(cart.getId())
                .shopId(shop.getId())
                .memo(cart.getMemo())
                .type(shop.getType())
                .name(shop.getName())
                .price(shop.getPrice())
                .information(shop.getInformation())
                .build();
    }
}

