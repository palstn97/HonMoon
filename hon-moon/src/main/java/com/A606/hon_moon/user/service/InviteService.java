package com.A606.hon_moon.user.service;

import com.A606.hon_moon.checklist.dto.ChecklistResponseDto;
import com.A606.hon_moon.checklist.entity.Category;
import com.A606.hon_moon.checklist.entity.Checklist;
import com.A606.hon_moon.checklist.entity.Importance;
import com.A606.hon_moon.checklist.repository.CategoryRepository;
import com.A606.hon_moon.checklist.repository.ChecklistRepository;
import com.A606.hon_moon.global.auth.AuthService;
import com.A606.hon_moon.global.common.enums.ErrorCode;
import com.A606.hon_moon.global.common.exception.BaseException;
import com.A606.hon_moon.global.common.exception.UserException;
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
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class InviteService {

    private final StringRedisTemplate redisTemplate;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ChecklistRepository checklistRepository;
    private final CoupleRepository coupleRepository;
    private final AuthService authService;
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
        Map<String, String> result = new HashMap<>();
        String senderEmail = redisTemplate.opsForValue().get("invite:" + code);
        if (senderEmail == null) {
            throw new BaseException(ErrorCode.EXPIRED_INVITE_CODE);
        }

        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new UserException(ErrorCode.NOT_FOUND_SENDER));
        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() -> new UserException(ErrorCode.NOT_FOUND_RECEIVER));
        
        // 수신자도 이미 회원가입된 상태에서 초대수락한 경우
        if (receiver.getCouple() != null) {
            // sender의 커플 정보에 체크리스트 합치기
            List<Checklist> chklists = checklistRepository.findInNC2NotInNC1(sender.getCouple().getId(), receiver.getCouple().getId());
            for (Checklist checklist : chklists) {
                checklistRepository.save(Checklist.builder()
                        .couple(sender.getCouple())
                        .category(checklist.getCategory())
                        .isCompleted(checklist.getIsCompleted())
                        .importance(checklist.getImportance())
                        .build());
            }

        } else { // 수신자가 회원가입과 동시에 초대수락한 경우(수신자는 커플 정보 없는 경우)
            // 즉, 아래의 acceptInvite(String code, String receiverEmail, Long[] categoryArr)에서 호출한 경우
            result.put("coupleIdStr", sender.getCouple().getId().toString());
        }

        // 체크리스트 합친 다음에 receiver에 Couple 연동 저장
        receiver.setCouple(sender.getCouple());
        userRepository.save(receiver);

        redisTemplate.delete("invite:" + code); // Redis에서 코드 제거

        try {
            // 임의 계좌 및 카드 3개 생성
//        this.createAccountCard(userKey);
            this.createAccountCard(sender.getCouple().getUserKey());
        } catch (HttpClientErrorException e) {
            Map<String, Object> errorMap = apiUtil.getErrorMap(e);
            String responseMessage = errorMap.get("responseMessage").toString();
            throw new BaseException(ErrorCode.SSAFY_API_ERROR, responseMessage);
        }
//        AuthService.LoginResult loginResult = authService.login(
//                receiver.getEmail(),
//                receiver.getPassword()
//        );
//        result.put("accessToken", loginResult.accessToken());
//        result.put("refreshToken", loginResult.refreshToken());
        return result;
    }


    @Transactional
    public Map<String, String> acceptInvite(String code, String receiverEmail, Long[] categoryIdArr) {
        Map<String, String> result = this.acceptInvite(code, receiverEmail);
        Long coupleId = Long.parseLong(result.get("coupleIdStr"));
        result.remove("coupleIdStr");

        List<Checklist> checklists = checklistRepository.findByCoupleId(coupleId);
        for (Long id : categoryIdArr) {
            boolean exist = false;
            for (Checklist checklist : checklists) {
                Long categoryId = checklist.getCategory().getId();
                if (categoryId.equals(id)) {
                    exist = true;
                    break;
                }
            }
            // 체크리스트 생성 - 기존 커플 정보에 등록된거 빼고 없는 카테고리면 체크리스트에 저장
            if (!exist) {
                Category category = categoryRepository.findById(id)
                        .orElseThrow(() -> new IllegalArgumentException("Invalid category ID"));

                Couple couple = coupleRepository.findById(coupleId)
                        .orElseThrow(() -> new IllegalArgumentException("Invalid couple ID"));

                checklistRepository.save(Checklist.builder()
                        .couple(couple)
                        .category(category)
                        .isCompleted(false)
                        .importance(Importance.REQUIRED)
                        .build());
            }
        }
        return result;
    }

    // 임의 계좌 및 카드 3개 생성하는 메서드
    public void createAccountCard(String userKey) {
        Map<String,Object> payload = new HashMap<>();
        Map<String,Object> payload2 = new HashMap<>();
        Map<String,Object> payload3 = new HashMap<>();
        Map<String,Object> payload4 = new HashMap<>();
        Map<String,Object> res = null;
        Map<String,Object> res2 = null;
        Map<String,Object> res3 = null;

        String url = "demandDeposit/createDemandDepositAccount";
        String url2 = "creditCard/createCreditCard";
        String url3 = "demandDeposit/updateDemandDepositAccountDeposit";
        String url4 = "creditCard/createCreditCardTransaction";

        payload.put("accountTypeUniqueNo", "003-1-90d904ff4d4e47");
        res = apiUtil.post(url, payload, userKey);
//        System.out.println("==========res : "+res.toString());
        payload2.put("cardUniqueNo","1006-20a9d490fd744cf");
        payload2.put("withdrawalAccountNo",String.valueOf(res.get("accountNo")));
        payload2.put("withdrawalDate",1);
        res2 = apiUtil.post(url2, payload2, userKey);
//        System.out.println("==========res2 : "+res2.toString());
        payload3.put("accountNo",String.valueOf(res.get("accountNo")));
        payload3.put("transactionBalance","120000000");
        payload3.put("transactionSummary","총 예산");
        res3 = apiUtil.post(url3, payload3, userKey);
//        System.out.println("==========res3 : "+res3.toString());

        payload4.put("cardNo",res2.get("cardNo"));
        payload4.put("cvc",res2.get("cvc"));
        payload4.put("merchantId","1"); // 사용처 아이디
        payload4.put("paymentBalance","500000");
        apiUtil.post(url4, payload4, userKey);

        payload.put("accountTypeUniqueNo", "001-1-c193b643743644");
        res = apiUtil.post(url, payload, userKey);
        payload2.put("cardUniqueNo","1005-234b346cdc1c476");
        payload2.put("withdrawalAccountNo",String.valueOf(res.get("accountNo")));
        payload2.put("withdrawalDate",1);
        res2 = apiUtil.post(url2, payload2, userKey);
        payload3.put("accountNo",String.valueOf(res.get("accountNo")));
        payload3.put("transactionBalance","120000000");
        payload3.put("transactionSummary","총 예산");
        apiUtil.post(url3, payload3, userKey);

        payload.put("accountTypeUniqueNo", "004-1-7f79597a2c594e");
        res = apiUtil.post(url, payload, userKey);
        payload2.put("cardUniqueNo","1001-53ad125730ed482");
        payload2.put("withdrawalAccountNo",String.valueOf(res.get("accountNo")));
        payload2.put("withdrawalDate",1);
        res2 = apiUtil.post(url2, payload2, userKey);
        payload3.put("accountNo",String.valueOf(res.get("accountNo")));
        payload3.put("transactionBalance","120000000");
        payload3.put("transactionSummary","총 예산");
        apiUtil.post(url3, payload3, userKey);

    }
}
