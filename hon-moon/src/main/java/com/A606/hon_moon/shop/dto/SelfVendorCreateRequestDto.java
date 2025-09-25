package com.A606.hon_moon.shop.dto;

import com.A606.hon_moon.global.common.enums.Type;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class SelfVendorCreateRequestDto {

    private Type type;

    @NotBlank
    private String name;

    @Min(0)
    private Integer price;

    private String memo;
}
