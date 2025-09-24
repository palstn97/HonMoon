package com.A606.hon_moon.card.repository;

import com.A606.hon_moon.card.entity.Card;
import com.A606.hon_moon.card.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CardRepository extends JpaRepository<Card,Long> {
    Card findByCouple_Id(Long coupleId);
}
