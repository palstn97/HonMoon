package com.A606.hon_moon.budget.service;

import com.A606.hon_moon.budget.dto.BudgetExpenseRequestDto;
import com.A606.hon_moon.budget.dto.BudgetRequestDto;
import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.budget.entity.BudgetExpense;
import com.A606.hon_moon.budget.repository.BudgetExpenseRepository;
import com.A606.hon_moon.budget.repository.BudgetRepository;
import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.entity.User;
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

    public Budget createBudget(BudgetRequestDto dto) {
        return budgetRepository.save(Budget.of(dto));
    }

    @Transactional
    public Budget updateBudget(BudgetRequestDto dto, Couple couple, Checklist checklist) {
        Budget budget = budgetRepository.save(Budget.of(dto));
        if (checklist != null) {
            budget.setChecklist(checklist);
        }
        if (couple != null) {
            budget.setCouple(couple);
        }
        return budgetRepository.save(budget);
    }

    public BudgetExpense saveBudgetExpense(BudgetExpenseRequestDto dto) {
        return budgetExpenseRepository.save(BudgetExpense.of(dto));
    }

    @Transactional
    public BudgetExpense updateBudgetExpense(BudgetExpenseRequestDto dto, Budget budget) {
        BudgetExpense budgetExpense = BudgetExpense.of(dto);
        if (budget != null) {
            budgetExpense.setBudget(budget);
        }
        return budgetExpenseRepository.save(budgetExpense);
    }

    public Optional<List<Budget>> getBudgetList(Long coupleId) {
        return budgetRepository.findByCoupleId(coupleId);
    }

    public Optional<Budget> getBudget(Long id) {
        return budgetRepository.findById(id);
    }

    public Optional<BudgetExpense> getBudgetExpense(Long id) {
        return budgetExpenseRepository.findById(id);
    }

    public Optional<List<BudgetExpense>> getBudgetExpenseList(Long id) {
        return budgetExpenseRepository.findByBudgetId(id);
    }

}
