package com.A606.hon_moon.global.common.util;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class APIUtil {

    @Value("${api.key}")
    private String apiKey;

    private static final String BASE_URL = "https://finopenapi.ssafy.io/ssafy/api/v1/edu/";

    private final RestTemplate restTemplate;

    private HttpHeaders commonHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        return headers;
    }

    private Map<String, Object> buildCommonHeader(String path) {
        LocalDateTime now = LocalDateTime.now();

        String apiName = path.substring(path.lastIndexOf("/") + 1);

        String date = now.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String time = now.format(DateTimeFormatter.ofPattern("HHmmss"));
        String uniqueNo = date + time+"000000";

        Map<String, Object> header = new HashMap<>();
        header.put("apiName", apiName);
        header.put("transmissionDate", date);
        header.put("transmissionTime", time);
        header.put("institutionCode", "00100");
        header.put("fintechAppNo", "001");
        header.put("apiServiceCode", apiName);
        header.put("institutionTransactionUniqueNo", uniqueNo);
        header.put("apiKey", apiKey);

        return header;
    }

    public <T> ResponseEntity<String> post(String path, Map<String,Object> payload) {

        payload.put("Header", buildCommonHeader(path));

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, commonHeaders());

        return restTemplate.postForEntity(BASE_URL + path, entity, String.class);
    }

    public <T> ResponseEntity<String> get(String path) {

        Map<String, Object> payload = new HashMap<>();
        payload.put("Header", buildCommonHeader(path));

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, commonHeaders());

        return restTemplate.postForEntity(BASE_URL + path, entity, String.class);
    }

}

