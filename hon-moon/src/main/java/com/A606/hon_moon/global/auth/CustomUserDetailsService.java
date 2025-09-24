package com.A606.hon_moon.global.auth;

import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.repository.CoupleRepository;
import com.A606.hon_moon.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;
    private final CoupleRepository coupleRepository;

    @Override
    public UserDetails loadUserByUsername(String coupleIdStr) throws UsernameNotFoundException {
        long coupleId = Long.parseLong(coupleIdStr);
        Couple couple = coupleRepository.findById(coupleId)
                .orElseThrow(() -> new UsernameNotFoundException("해당 커플 정보가 없습니다: " + coupleId));
        return new CustomUserDetails(couple);
    }

}