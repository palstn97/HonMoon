package com.A606.hon_moon.budget.service;

import com.A606.hon_moon.budget.dto.BudgetExpenseRequestDto;
import com.A606.hon_moon.budget.dto.BudgetRequestDto;
import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.budget.entity.BudgetExpense;
import com.A606.hon_moon.budget.repository.BudgetExpenseRepository;
import com.A606.hon_moon.budget.repository.BudgetRepository;
import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.checklist.repository.ChecklistRepository;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.repository.CoupleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final BudgetExpenseRepository budgetExpenseRepository;
    private final ChecklistRepository checklistRepository;
    private final CoupleRepository coupleRepository;

    public Budget createBudget(BudgetRequestDto dto) {
        // 이미 예산있으면 에러 리턴
        budgetRepository.findByChecklistIdAndCoupleId(dto.getChecklistId(), dto.getCoupleId()).ifPresent(budget -> {
            throw new BaseException(ErrorCode.BUDGET_CHECKLIST_ERROR);
        });
        Budget budget = Budget.of(dto, null);
        Couple couple= coupleRepository.findById(dto.getCoupleId()).orElseThrow(() -> {
            throw new BaseException(ErrorCode.NOT_FOUND_COUPLE);
        });
        budget.setCouple(couple);
        Checklist checklist = checklistRepository.findById(dto.getChecklistId()).orElseThrow(() -> {
            throw new BaseException(ErrorCode.NOT_FOUND_CHECKLIST_ERROR);
        });
        budget.setChecklist(checklist);
        return budgetRepository.save(budget);
    }

    public Budget getBudget(Long budgetId) {
        return budgetRepository.findById(budgetId).orElseThrow(() -> new BaseException(ErrorCode.INTERNAL_SERVER_ERROR, "해당 아이디로 등록된 예산이 없습니다."));
    }

    public List<Budget> getBudgetList(Long coupleId) {
        return budgetRepository.findByCoupleId(coupleId).orElseThrow(() -> new BaseException(ErrorCode.INTERNAL_SERVER_ERROR, "해당 커플에 등록된 예산들이 없습니다. id="+coupleId));
    }

    @Transactional
    public Budget updateBudget(Long id, BudgetRequestDto dto) {
        Budget budget = this.getBudget(id);
        // total 값이 있으면 업데이트
        if (dto.getTotal() != null) {
            budget.setTotal(dto.getTotal());
        }
        // spentAmount 값이 있으면 업데이트
        if (dto.getSpentAmount() != null) {
            budget.setSpentAmount(dto.getSpentAmount());
        }
        // couple 값이 있으면 업데이트
        if (dto.getCoupleId() != null) {
            Couple couple = coupleRepository.findById(dto.getCoupleId())
                    .orElseThrow(() -> new BaseException(ErrorCode.INTERNAL_SERVER_ERROR, "해당 커플이 존재하지 않습니다. id=" + dto.getCoupleId()));
            budget.setCouple(couple);
        }
        // checklist 값이 있으면 업데이트
        if (dto.getChecklistId() != null) {
            Checklist checklist = checklistRepository.findById(dto.getChecklistId())
                    .orElseThrow(() -> new BaseException(ErrorCode.INTERNAL_SERVER_ERROR, "해당 체크리스트가 존재하지 않습니다. id=" + dto.getChecklistId()));
            budget.setChecklist(checklist);
        }
        return budgetRepository.save(budget);
    }

    public void deleteBudget(Long id) {
        budgetRepository.deleteById(id);
    }

    public BudgetExpense createBudgetExpense(BudgetExpenseRequestDto dto) {
        BudgetExpense budgetExpense = BudgetExpense.of(dto, null);

        Budget budget = this.getBudget(dto.getBudgetId());
        budgetExpense.setBudget(budget);

        // 지출내역 예산에도 추가
        budget.setSpentAmount(budget.getSpentAmount()+budgetExpense.getExpense());
        budgetRepository.save(budget);

        return budgetExpenseRepository.save(budgetExpense);
    }

    @Transactional
    public BudgetExpense updateBudgetExpense(Long id, BudgetExpenseRequestDto dto) {
        Budget budget = this.getBudget(dto.getBudgetId());
        BudgetExpense budgetExpense = this.getBudgetExpense(id);

        // budget 값이 있으면 업데이트
        if (budget != null) {
            budgetExpense.setBudget(budget);
        }
        // expense 값이 있으면 업데이트
        if (dto.getExpense() != null) {
            budgetExpense.setExpense(dto.getExpense());
        }
        // details 값이 있으면 업데이트
        if (dto.getDetails() != null) {
            budgetExpense.setDetails(dto.getDetails());
        }
        if (dto.getTransactionUniqueNo() != null) {
            budgetExpense.setTransactionUniqueNo(dto.getTransactionUniqueNo());
        }
        return budgetExpenseRepository.save(budgetExpense);
    }

    public BudgetExpense getBudgetExpense(Long id) {
        return budgetExpenseRepository.findById(id).orElseThrow(() -> new BaseException(ErrorCode.INTERNAL_SERVER_ERROR, "해당 지출내역 아이디로 등록된 지출내역이 없습니다. id="+id));
    }

    public List<BudgetExpense> getBudgetExpenseList(Long budgetId) {
        return budgetExpenseRepository.findByBudgetId(budgetId).orElseThrow(() -> new BaseException(ErrorCode.INTERNAL_SERVER_ERROR, "해당 예산에 등록된 지출내역이 없습니다. id="+budgetId));
    }
    public void deleteBudgetExpense(Long id) {
        budgetExpenseRepository.deleteById(id);
    }

}
