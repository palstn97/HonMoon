package com.A606.hon_moon.shop.entity;

import com.A606.hon_moon.global.common.enums.Type;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "shop")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Shop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Type type;

    @Column(length = 100, nullable = false)
    private String name;

    @Column(nullable = false)
    private Integer price;

    @Column
    private String information;
}