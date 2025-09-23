package com.A606.hon_moon.cart.repository;

import com.A606.hon_moon.cart.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart,Long> {

    boolean existsByCoupleIdAndShopId(Long coupleId, Long shopId);

    Optional<Cart> findByCoupleIdAndShopId(Long coupleId, Long shopId);

    List<Cart> findAllByCoupleId(Long coupleId);
}
