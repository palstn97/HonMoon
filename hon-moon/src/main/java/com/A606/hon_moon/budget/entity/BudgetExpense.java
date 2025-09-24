package com.A606.hon_moon.budget.entity;

import com.A606.hon_moon.budget.dto.BudgetExpenseRequestDto;
import com.A606.hon_moon.budget.dto.BudgetRequestDto;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "Budget")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetExpense {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "budget_id")
    private Budget budget;

    @Column(nullable = false)
    private Long expense;

    @Column(nullable = true)
    private String details;

    @Column(nullable = true)
    private Long transactionUniqueNo;

    public static BudgetExpense of(BudgetExpenseRequestDto dto) {
        return BudgetExpense.builder()
                .id(dto.getId())
                .expense(dto.getExpense())
                .details(dto.getDetails())
                .transactionUniqueNo(dto.getTransactionUniqueNo())
                .build();
    }
}
