package com.A606.hon_moon.user.service;


import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.UserException;
import com.A606.hon_moon.user.dto.UserRequestDto;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.repository.UserRepository;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    @Transactional
    public User saveUser(UserRequestDto dto) {
        userRepository.findByEmail(dto.getEmail()).ifPresent(user -> {
            throw new UserException(ErrorCode.DUPLICATE_EMAIL);
        });

        if (!isValid(dto.getPassword())) {
            throw new UserException(ErrorCode.INVALID_INPUT);
        }

        dto.encodePassword(passwordEncoder.encode(dto.getPassword()));

        return userRepository.save(User.of(dto));
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }

    // 8글자 이상인지만 확인합니다.
    private boolean isValid(@NonNull String password) {
        return password.matches("^.{8,}$");
    }


    public Optional<User> getUser(String email) {
        return userRepository.findByEmail(email);
    }

    public Optional<User> getUser(long id) {
        return userRepository.findById(id);
    }

    public Optional<List<User>> getUserListByCoupleId(long coupleId) {
        return userRepository.findAllByCoupleId(coupleId);
    }
}