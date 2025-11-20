package com.A606.hon_moon.card.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "Transaction")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 외래키 매핑
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "card_id", nullable = false)
    private Card card;

    @Column(unique = true)
    private Long transactionUniqueNo;

    @Column(length = 100)
    private String categoryName;

    private Integer transactionBalance;
}