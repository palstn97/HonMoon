package com.A606.hon_moon.card.service;

import com.A606.hon_moon.card.repository.CardRepository;
import com.A606.hon_moon.card.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CardService {

    private final CardRepository cardRepository;
    private final TransactionRepository transactionRepository;


}
