package com.A606.hon_moon.budget.repository;


import com.A606.hon_moon.budget.entity.Budget;
import com.A606.hon_moon.budget.entity.BudgetExpense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetExpenseRepository extends JpaRepository<BudgetExpense,Long> {

    Optional<BudgetExpense> findById(Long id);

    Optional<List<BudgetExpense>> findByBudgetId(Long budgetId);

}
