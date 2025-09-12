package com.A606.hon_moon.common.util;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Value;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;


@Data
@Builder
public class CommonHeader {
    private String apiName;   // 파라미터로 입력받음
    private String transmissionDate;
    private String transmissionTime;
    private String institutionCode;
    private String fintechAppNo;
    private String apiServiceCode;
    private String institutionTransactionUniqueNo;
    private String apiKey;

    public static CommonHeader getHeader(String apiName,String apiKey) {

        LocalDateTime now = LocalDateTime.now();

        String date = now.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String time = now.format(DateTimeFormatter.ofPattern("HHmmss"));
        String uniqueNo = date + time; // DATE + TIME 조합

        return CommonHeader.builder()
                .apiName(apiName)
                .transmissionDate(date)
                .transmissionTime(time)
                .institutionCode("00100")
                .fintechAppNo("001")
                .apiServiceCode(apiName)
                .apiKey(apiKey)
                .institutionTransactionUniqueNo(uniqueNo)
                .build();
    }
}

