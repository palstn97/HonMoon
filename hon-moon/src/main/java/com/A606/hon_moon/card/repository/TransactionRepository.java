package com.A606.hon_moon.card.repository;

import com.A606.hon_moon.card.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionRepository extends JpaRepository<Transaction,Long> {
}
