package com.A606.hon_moon.shop.repository;

import com.A606.hon_moon.shop.entity.Confirmation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ConfirmationRepository extends JpaRepository<Confirmation, Long> {
    Optional<Confirmation> findByCoupleIdAndCheckId(Long coupleId, Long checkId);

    List<Confirmation> findAllByCoupleId(Long coupleId);
}
