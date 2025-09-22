package com.A606.hon_moon.shop.entity;

import com.A606.hon_moon.global.common.enums.Type;
import com.A606.hon_moon.user.entity.Couple;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity(name = "ShopSelfCart")
@Table(name = "self_cart")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SelfCart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "couple_id")
    private Couple couple;

    @Column(name = "shop_name", length = 255, nullable = false)
    private String shopName;

    private Integer price;

    @Lob
    private String memo;

    @Enumerated(EnumType.STRING)
    private Type type;
}
