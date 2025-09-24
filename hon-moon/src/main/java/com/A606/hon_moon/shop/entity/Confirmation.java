package com.A606.hon_moon.shop.entity;

import com.A606.hon_moon.user.entity.Couple;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "confirmation")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Confirmation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "couple_id")
    private Couple couple;

    @Column(name = "check_id", nullable = false)
    private Long checkId;

    @Column(name = "isSelf")
    private Boolean isSelf;

    @Column(name = "cart_id")
    private Long cartId;

    public void updateDecision(Boolean isSelf, Long cartId) {
        this.isSelf = isSelf;
        this.cartId = cartId;
    }
}
