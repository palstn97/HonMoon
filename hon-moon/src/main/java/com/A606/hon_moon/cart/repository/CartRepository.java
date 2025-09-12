package com.A606.hon_moon.cart.repository;

import com.A606.hon_moon.cart.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartRepository extends JpaRepository<Cart,Long> {
}
