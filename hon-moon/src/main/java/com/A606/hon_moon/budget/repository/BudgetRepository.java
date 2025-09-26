package com.A606.hon_moon.budget.repository;


import com.A606.hon_moon.budget.entity.Budget;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget,Long> {


    Optional<Budget> findById(Long id);

    Optional<Budget> findByChecklistIdAndCoupleId(Long checklistId, Long coupleId);

    List<Budget> findAllByCouple_Id(Long coupleId);
}
