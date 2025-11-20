package com.A606.hon_moon.cart.repository;

import com.A606.hon_moon.cart.entity.SelfCart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SelfCartRepository extends JpaRepository<SelfCart,Long> {
    List<SelfCart> findAllByCoupleId(Long coupleId);
    Optional<SelfCart> findByCoupleIdAndName(Long coupleId, String name);
}
