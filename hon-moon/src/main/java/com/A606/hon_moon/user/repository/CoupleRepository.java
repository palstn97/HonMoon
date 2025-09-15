package com.A606.hon_moon.user.repository;

import com.A606.hon_moon.user.entity.Couple;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CoupleRepository extends JpaRepository<Couple, Long> {
    Optional<Couple> findByRepresentativeEmail(String representativeEmail);
}