package com.A606.hon_moon.global.common.util;
import com.A606.hon_moon.global.auth.CustomUserDetails;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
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

    private static final String BASE_URL = "https://finopenapi.ssafy.io/ssafy/api/v1/";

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
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String userKey = null;
        if (authentication != null) {
            Object principal = authentication.getPrincipal();
            if (principal instanceof CustomUserDetails) {
                userKey = ((CustomUserDetails) principal).getUserKey();
            } else if (principal instanceof UserDetails) {
                userKey = ((UserDetails) principal).getUsername();
            } else if (principal instanceof String) {
                // principal이 그냥 username String인 경우
                userKey = (String) principal;
            } else {
                throw new IllegalStateException("Unexpected principal type: " + principal.getClass());
            }
        }

        Map<String, Object> header = new HashMap<>();
        header.put("apiName", apiName);
        header.put("transmissionDate", date);
        header.put("transmissionTime", time);
        header.put("institutionCode", "00100");
        header.put("fintechAppNo", "001");
        header.put("apiServiceCode", apiName);
        header.put("institutionTransactionUniqueNo", uniqueNo);
        header.put("apiKey", apiKey);
        header.put("userKey", userKey);
        return header;
    }

    private Map<String, Object> buildCommonHeader(String path, String userKey) {
        Map<String, Object> header = buildCommonHeader(path);
        header.put("userKey", userKey);
        return header;
    }

    public <T> Map<String, Object> post(String path, Map<String,Object> payload) {
        payload.put("Header", buildCommonHeader("edu/"+path));
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, commonHeaders());
        try {
            return getResponseMap(restTemplate.postForEntity(BASE_URL + path, entity, String.class));
        } catch (HttpClientErrorException e) {
            return getErrorMap(e);
        }
    }

    public <T> Map<String, Object> post(String path, Map<String,Object> payload, String userKey) {
        payload.put("Header", buildCommonHeader("edu/"+path, userKey));
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, commonHeaders());
        try {
            return getResponseMap(restTemplate.postForEntity(BASE_URL + path, entity, String.class));
        } catch (HttpClientErrorException e) {
            return getErrorMap(e);
        }
    }

    public <T> Map<String, Object> get(String path) {

        Map<String, Object> payload = new HashMap<>();
        payload.put("Header", buildCommonHeader(path));

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, commonHeaders());

        try {
            return getResponseMap(restTemplate.postForEntity(BASE_URL + path, entity, String.class));
        } catch (HttpClientErrorException e) {
            return getErrorMap(e);
        }
    }

    // API 요청응답 response의 JSON String을 Map으로 바꿔서 return
    public Map<String, Object> getResponseMap(ResponseEntity<String> responseEntity) {
        ObjectMapper mapper = new ObjectMapper();
        try {
            Map<String, Object> responseMap = mapper.readValue(responseEntity.getBody(), new TypeReference<>() {});

            return responseMap;
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            return null;
        }
    }
    
    // API 요청 중 HttpClientErrorException 발생시 exception의 JSON String을 Map으로 바꿔서 return
    public Map<String, Object> getErrorMap(HttpClientErrorException error) {
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(error.getResponseBodyAsString(), new TypeReference<>() {});
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            return null;
        }
    }


    // ssafy api 중 사용자 관련 요청은 body 형식이 달라서 새로 만듬
    public <T> Map<String, Object> postForSsafyMember(String path, Map<String,Object> payload) {
        payload.put("Header", buildCommonHeader(path));
        payload.put("apiKey", apiKey);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, commonHeaders());

        try {
            return getResponseMap(restTemplate.postForEntity(BASE_URL + path, entity, String.class));
        } catch (HttpClientErrorException e) {
            return getErrorMap(e);
        }
    }

}

