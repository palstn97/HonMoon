package com.A606.hon_moon.card.dto;

import jakarta.persistence.Column;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CardReqeust {

    private String cardNo;

    private Integer cvc;

    private String cardIssuerName;

    private String cardName;
}
