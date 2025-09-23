package com.A606.hon_moon.budget.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetExpenseRequestDto {
    private Long id;
    private Long budgetId;
    private Long expense;
    private String details;
    private Long transactionUniqueNo;
}
