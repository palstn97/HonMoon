package com.A606.hon_moon.budget.dto;

import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.user.entity.Couple;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetRequestDto {
    private Long id;
    private Long coupleId;
    private Long checklistId;
    private Long total;
    private Long spentAmount;
}
