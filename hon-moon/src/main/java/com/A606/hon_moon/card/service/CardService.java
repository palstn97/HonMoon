package com.A606.hon_moon.card.service;

import com.A606.hon_moon.card.dto.CardReqeust;
import com.A606.hon_moon.card.entity.Card;
import com.A606.hon_moon.card.repository.CardRepository;
import com.A606.hon_moon.card.repository.TransactionRepository;
import com.A606.hon_moon.global.common.util.APIUtil;
import com.A606.hon_moon.user.entity.Couple;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CardService {

    private final CardRepository cardRepository;
    private final TransactionRepository transactionRepository;
    private final APIUtil apiUtil;

    public boolean linkCard(Long coupleId, CardReqeust cardReqeust) {

        Couple couple = Couple.builder()
                .id(coupleId)
                .build();

        Card card = Card.builder()
                .couple(couple)
                .cardNo(cardReqeust.getCardNo())
                .cvc(cardReqeust.getCvc())
                .cardIssuerName(cardReqeust.getCardIssuerName())
                .cardName(cardReqeust.getCardName())
                .build();

        cardRepository.save(card);

        return true;
    }

    public List<Map<String, Object>> transactions(Long coupleId) {

        Card findCard = cardRepository.findByCouple_Id(coupleId);
        String endDate = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        //카드 거래기록
        Map<String, Object> responseMap = apiUtil.post("creditCard/inquireCreditCardTransactionList",Map.of("cardNo",findCard.getCardNo(),"cvc",findCard.getCvc(),"startDate","20250101","endDate",endDate));

        Map<String, Object> rec = (Map<String, Object>) responseMap.get("REC");
        List<Map<String, Object>> transactionList = (List<Map<String, Object>>) rec.get("transactionList");

        return transactionList;
    }

    public List<Map<String,Object>> recommendCard(Long coupleId) {

        Card findCard = cardRepository.findByCouple_Id(coupleId);
        String endDate = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        //카드 거래기록
        Map<String, Object> responseMap = apiUtil.post("creditCard/inquireCreditCardTransactionList",Map.of("cardNo",findCard.getCardNo(),"cvc",findCard.getCvc(),"startDate","20250101","endDate",endDate));

        Map<String, Object> rec = (Map<String, Object>) responseMap.get("REC");

        //거래기록 필요한 것들
        //categoryName: 카테고리명
        //transactionBalance: 결제 가격
        List<Map<String, Object>> transactionList = (List<Map<String, Object>>) rec.get("transactionList");

        Map<String,Integer> balances = new HashMap<>();

        for(Map<String, Object> transaction : transactionList) {
            String categoryName = transaction.get("categoryName").toString();
            Integer transactionBalance = (Integer) transaction.get("transactionBalance");
            if(!balances.containsKey(categoryName)) {
                balances.put(categoryName, transactionBalance);
            }
            else{
                balances.put(categoryName, balances.get(categoryName) + transactionBalance);
            }
        }

        //카드 상품들
        responseMap = apiUtil.post("creditCard/inquireCreditCardList",Map.of());

        List<Map<String, Object>> recs = (List<Map<String, Object>>) responseMap.get("REC");

        //카드 상품들
        //cardIssuerName: 카드회사
        //cardName: 카드 이름
        //maxBenefitLimit : 혜택 한도
        //cardDescription : 카드 혜택 설명
        //cardBenefitsInfo
        //categoryName : 카테고리명
        // discountRate : 할인율

        List<Map<String,Object>> resultCards = new ArrayList<>();

        for(Map<String, Object> card : recs) {
            String cardIssuerName = card.get("cardIssuerName").toString();
            String cardName = card.get("cardName").toString();
            Integer maxBenefitLimit = (Integer) card.get("maxBenefitLimit");
            String cardDescription = card.get("cardDescription").toString();
            Integer discountAmount = 0;

            List<Map<String, Object>> benefits = (List<Map<String, Object>>) card.get("cardBenefitsInfo");
            for(Map<String, Object> benefit : benefits) {
                String categoryName = benefit.get("categoryName").toString();
                Double discountRate = (Double) benefit.get("discountRate");

                if(balances.containsKey(categoryName)) {
                    Double discount = balances.get(categoryName)*discountRate/100;
                    discountAmount += discount.intValue();
                }
            }

            if(discountAmount > maxBenefitLimit) {
                discountAmount = maxBenefitLimit;
            }

            Map<String, Object> resultCard = new HashMap<>();
            resultCard.put("cardIssuerName", cardIssuerName);
            resultCard.put("cardName", cardName);
            resultCard.put("maxBenefitLimit", maxBenefitLimit);
            resultCard.put("cardDescription", cardDescription);
            resultCard.put("discountAmount", discountAmount);

            resultCards.add(resultCard);
        }

        return resultCards;
    }
}
