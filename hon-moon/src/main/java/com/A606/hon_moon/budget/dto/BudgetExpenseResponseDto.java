package com.A606.hon_moon.budget.dto;

import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.budget.entity.BudgetExpense;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetExpenseResponseDto {
    private Long id;
//    private Long budgetId;
    private Budget budget;
    private Long expense;
    private String details;
    private Long transactionUniqueNo;

    public BudgetExpenseResponseDto(BudgetExpense budgetExpense) {
        this.id = budgetExpense.getId();
//        this.budgetId = budgetExpense.getBudget() != null? budgetExpense.getBudget().getId() : null;
        this.budget = budgetExpense.getBudget();
        this.expense = budgetExpense.getExpense();
        this.details = budgetExpense.getDetails();
        this.transactionUniqueNo = budgetExpense.getTransactionUniqueNo();
    }
}
