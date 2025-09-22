package com.A606.hon_moon.user.service;

import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.global.common.util.APIUtil;
import com.A606.hon_moon.global.common.util.JwtUtil;
import com.A606.hon_moon.user.entity.Couple;
import com.A606.hon_moon.user.entity.User;
import com.A606.hon_moon.user.repository.CoupleRepository;
import com.A606.hon_moon.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class InviteService {

    private final StringRedisTemplate redisTemplate;
    private final UserRepository userRepository;
    private final CoupleRepository coupleRepository;
    private final JwtUtil jwtUtil;
    private final APIUtil apiUtil;

    // 초대 링크 생성
    @Transactional
    public String generateInviteCode(String senderId) {
        String code = UUID.randomUUID().toString().substring(0, 8);
        redisTemplate.opsForValue().set("invite:" + code, senderId.toString(), 24, TimeUnit.HOURS);
        return code;
    }

    // 초대 수락
    @Transactional
    public Map<String, String> acceptInvite(String code, String receiverEmail) {
        String senderEmail = redisTemplate.opsForValue().get("invite:" + code);
        if (senderEmail == null) {
            throw new RuntimeException("유효하지 않거나 만료된 초대 코드입니다.");
        }

        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new RuntimeException("보낸 사람이 없습니다."));
        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() -> new RuntimeException("받는 사람이 없습니다."));

        // ssafy 금융망에서 userKey 조회
        String userKey = null;
        Map<String,Object> payload = new HashMap<>();
        payload.put("userId", senderEmail); // sender(초대자)가 대표이메일임
        try {
            Map<String, Object> res = apiUtil.postForSsafyMember("/member/search", payload); // SSAFY 금융망 userKey 조회 요청
            userKey = String.valueOf(res.get("userKey"));
        } catch (HttpClientErrorException e) {
            Map<String, Object> errorMap = apiUtil.getErrorMap(e);
            String responseMessage = errorMap.get("responseMessage").toString();
            throw new BaseException(ErrorCode.SSAFY_USERKEY_ERROR, responseMessage);
        }

        // Couple 생성 및 저장
        Couple couple = coupleRepository.save(Couple.builder().representativeEmail(sender.getEmail()).build()); // 커플 생성 및 DB 저장
        couple.setUserKey(userKey); //userKey값 Couple에 저장. @Transactional 설정으로, 트랜잭션 종료 시 DB 반영 (Dirty Checking)

        sender.setCouple(couple); // 초대 보낸 사람의 사용자 정보(users 테이블)에 coupleId 저장. @Transactional 설정으로, 트랜잭션 종료 시 DB 반영 (Dirty Checking)
        receiver.setCouple(couple); // 초대 수락한 사람의 사용자 정보(users 테이블)에 coupleId 저장. @Transactional 설정으로, 트랜잭션 종료 시 DB 반영 (Dirty Checking)
//        userRepository.save(sender); // @Transactional 설정으로, 트랜잭션 종료 시 DB 반영 (Dirty Checking)
//        userRepository.save(receiver); // @Transactional 설정으로, 트랜잭션 종료 시 DB 반영 (Dirty Checking)

        redisTemplate.delete("invite:" + code); // Redis에서 코드 제거

        // 임의 계좌 및 카드 3개 생성
        this.createAccountCard(userKey);

        Map<String, String> result = new HashMap<>();
        result.put("accessToken", jwtUtil.generateToken(receiver));
        result.put("refreshToken", jwtUtil.generateRefreshToken());
        return result;
    }

    // 임의 계좌 및 카드 3개 생성하는 메서드
    public void createAccountCard(String userKey) {
        Map<String,Object> payload = new HashMap<>();
        Map<String,Object> payload2 = new HashMap<>();
        Map<String,Object> res = null;
        String url = "demandDeposit/createDemandDepositAccount";
        String url2 = "creditCard/createCreditCard";

        payload.put("accountTypeUniqueNo", "003-1-90d904ff4d4e47");
        res = apiUtil.post(url, payload, userKey);
        payload2.put("cardUniqueNo","1006-20a9d490fd744cf");
        payload2.put("withdrawalAccountNo",String.valueOf(res.get("accountNo")));
        payload2.put("withdrawalDate",1);
        apiUtil.post(url2, payload2, userKey);

        payload.put("accountTypeUniqueNo", "001-1-c193b643743644");
        res = apiUtil.post(url, payload, userKey);
        payload2.put("cardUniqueNo","1005-234b346cdc1c476");
        payload2.put("withdrawalAccountNo",String.valueOf(res.get("accountNo")));
        payload2.put("withdrawalDate",1);
        apiUtil.post(url2, payload2, userKey);

        payload.put("accountTypeUniqueNo", "004-1-7f79597a2c594e");
        res = apiUtil.post(url, payload, userKey);
        payload2.put("cardUniqueNo","1001-53ad125730ed482");
        payload2.put("withdrawalAccountNo",String.valueOf(res.get("accountNo")));
        payload2.put("withdrawalDate",1);
        apiUtil.post(url2, payload2, userKey);

    }
}
