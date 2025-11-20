package com.A606.hon_moon.budget.dto;

import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.user.entity.Couple;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetResponseDto {
    private Long id;
    private Long coupleId;
    private Long checklistId;
    private Long total;
    private Long spentAmount;

    public BudgetResponseDto(Budget budget) {
        this.id = budget.getId();
        this.coupleId = budget.getCouple().getId();
        this.checklistId = budget.getChecklist().getId();
        this.total = budget.getTotal();
        this.spentAmount = budget.getSpentAmount();
    }
}
