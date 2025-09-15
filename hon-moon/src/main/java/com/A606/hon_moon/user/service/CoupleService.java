package com.A606.hon_moon.user.service;

import com.A606.hon_moon.common.exception.ErrorCode;
import com.A606.hon_moon.global.common.exception.CoupleException;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.repository.CoupleRepository;
import com.A606.hon_moon.user.repository.UserRepository;
import com.A606.hon_moon.user.service.request.UserRequestDto;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CoupleService {

    private final PasswordEncoder passwordEncoder;
    private final CoupleRepository coupleRepository;
    private final UserRepository userRepository;

    @Transactional
    public Couple createCouple(UserRequestDto dto) {
        coupleRepository.findByRepresentativeEmail(dto.getEmail()).ifPresent(couple -> {
            throw new CoupleException(ErrorCode.DUPLICATE_COUPLE);
        });

        Couple couple = Couple.builder().representativeEmail(dto.getEmail()).build(); // 초대자의 이메일을 대표이메일로 설정해서 생성
        return coupleRepository.save(couple);
    }

    public Optional<Couple> getCouple(String email) {
        return coupleRepository.findByRepresentativeEmail(email);
    }

    public Optional<Couple> getCouple(long coupleId) {
        return coupleRepository.findById(coupleId);
    }
}