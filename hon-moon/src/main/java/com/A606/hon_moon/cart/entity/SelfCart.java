package com.A606.hon_moon.cart.entity;
import com.A606.hon_moon.global.common.enums.Type;
import com.A606.hon_moon.user.entity.Couple;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "self_cart")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SelfCart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "couple_id", nullable = false)
    private Couple couple;

    @Column(name = "shop_name", nullable = false)
    private String shopName;

    @Column(nullable = false)
    private String name;

    @Column
    private Integer price;

    @Column(columnDefinition = "TEXT")
    private String memo;

    @Enumerated(EnumType.STRING)
    private Type type;
}
