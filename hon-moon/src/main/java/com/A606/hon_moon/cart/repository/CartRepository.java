package com.A606.hon_moon.cart.repository;

import com.A606.hon_moon.cart.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart,Long> {

    boolean existsByCoupleIdAndShopId(Long coupleId, Long shopId);

    Optional<Cart> findByCoupleIdAndShopId(Long coupleId, Long shopId);

    List<Cart> findAllByCoupleId(Long coupleId);

    @Query("SELECT c FROM Cart c JOIN c.shop s WHERE c.couple.id = :coupleId AND s.name = :shopName")
    Optional<Cart> findByCoupleIdAndShopName(@Param("coupleId") Long coupleId, @Param("shopName") String shopName);
}
