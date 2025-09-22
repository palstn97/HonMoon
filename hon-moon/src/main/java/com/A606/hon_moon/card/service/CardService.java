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
}
