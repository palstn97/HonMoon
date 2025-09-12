package com.A606.hon_moon.card.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "Card")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long coupleId;

    @Column(length = 100, nullable = false)
    private String cardNo;

    private Integer cvc;

    @Column(length = 100)
    private String cardIssuerName;

    @Column(length = 100)
    private String cardName;

    @Column(length = 100)
    private String lastUpdateAt;

    @OneToMany(mappedBy = "card", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Transaction> transactions;
}
