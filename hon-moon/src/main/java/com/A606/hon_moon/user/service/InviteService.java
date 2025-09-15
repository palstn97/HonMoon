package com.A606.hon_moon.user.service;

import com.A606.hon_moon.global.common.config.JwtUtil;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.repository.CoupleRepository;
import com.A606.hon_moon.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class InviteService {

    private final StringRedisTemplate redisTemplate;
    private final UserRepository userRepository;
    private final CoupleRepository coupleRepository;
    private final JwtUtil jwtUtil;

    // 초대 링크 생성
    @Transactional
    public String generateInviteCode(Long senderId) {
        String code = UUID.randomUUID().toString().substring(0, 8);
        redisTemplate.opsForValue().set("invite:" + code, senderId.toString(), 24, TimeUnit.HOURS);
        return code;
    }

    // 초대 수락
    @Transactional
    public String acceptInvite(String code, Long receiverId) {
        String senderIdStr = redisTemplate.opsForValue().get("invite:" + code);
        if (senderIdStr == null) {
            throw new RuntimeException("유효하지 않거나 만료된 초대 코드입니다.");
        }

        Long senderId = Long.valueOf(senderIdStr);

        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("보낸 사람이 없습니다."));
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("받는 사람이 없습니다."));

        // Couple 생성 및 저장
        Couple couple = coupleRepository.save(Couple.builder().representativeEmail(sender.getEmail()).build()); // 커플 생성 및 DB 저장

        sender.setCouple(couple); // 초대 보낸 사람의 사용자 정보(users 테이블)에 coupleId 저장
        receiver.setCouple(couple); // 초대 수락한 사람의 사용자 정보(users 테이블)에 coupleId 저장

        userRepository.save(sender); // @Transactional 설정으로, 트랜잭션 종료 시 DB 반영 (Dirty Checking)
        userRepository.save(receiver); // @Transactional 설정으로, 트랜잭션 종료 시 DB 반영 (Dirty Checking)

        redisTemplate.delete("invite:" + code); // Redis에서 코드 제거

        return jwtUtil.generateToken(receiver); // receiver만 JWT 재발급하고 리턴
    }
}
