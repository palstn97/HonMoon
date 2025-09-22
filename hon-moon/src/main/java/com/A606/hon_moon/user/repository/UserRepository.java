package com.A606.hon_moon.user.repository;

import com.A606.hon_moon.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<List<User>> findAllByCoupleId(Long coupleId);

    Optional<User> findByEmail(String email);

}
