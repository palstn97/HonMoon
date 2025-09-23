package com.A606.hon_moon.budget.entity;

import com.A606.hon_moon.budget.dto.BudgetRequestDto;
import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.user.entity.Couple;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "Budget")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "couple_id", nullable = false)
    private Couple couple;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "checklist_id", nullable = false)
    private Checklist checklist;

    @Column(name = "total", nullable = false)
    private Long total;

    @Column(name = "spent_amount", nullable = false)
    private Long spentAmount;

    public static Budget of(BudgetRequestDto dto) {
        return Budget.builder()
                .id(dto.getId())
                .total(dto.getTotal())
                .spentAmount(dto.getSpentAmount())
                .build();
    }
}
