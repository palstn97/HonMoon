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
//        User user = userRepository.findByEmail(email)
//                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
//        return new CustomUsserDetails(user);
        long coupleId = Long.parseLong(coupleIdStr);
        Couple couple = coupleRepository.findById(coupleId).get();
        return new CustomUserDetails(couple);
    }

}