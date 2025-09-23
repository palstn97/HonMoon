package com.A606.hon_moon.global.common.util;

import com.A606.hon_moon.global.auth.CustomUserDetails;
import com.A606.hon_moon.user.entity.User;
import io.jsonwebtoken.*;
//import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SecurityException;
import jakarta.annotation.PostConstruct;
import jakarta.servlet.http.HttpServletRequest;
import lombok.Getter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;


@Slf4j(topic = "JwtUtil")
@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String SECRET_KEY;

    @Value("${jwt.expiration}")
    private long EXPIRATION;

    @Getter
    @Value("${jwt.refresh-token-validity-in-milliseconds}")
    private long REFRESH_TOKEN_EXPIRATION;

    private static Key key;  // 서명에 사용될 Secret Key 객체

    // JWT Constants
    public static final String AUTHORIZATION_HEADER = "Authorization";  // Access Token 헤더 이름
    public static final String REFRESH_TOKEN_HEADER = "Refresh-Token"; // Refresh Token 헤더 이름
    public static final String BEARER_PREFIX = "Bearer "; // JWT 접두사
    public static final String AUTHORITIES_KEY = "auth";  // 권한 정보를 담을 클레임 키

    @PostConstruct // 의존성 주입이 완료된 후 실행 (초기화 메서드)
    public void init() {
        this.key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));
    }

    // Access Token 생성
    public String generateToken(CustomUserDetails userDetails) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + EXPIRATION);

        return Jwts.builder()
                .setSubject(userDetails.getUsername())// coupleId를 string으로
//                .claim("coupleId", userDetails.getCoupleId())
//                .claim("id", userDetails.getId())
                .setIssuedAt(now) // 토큰 발급 시간
                .setExpiration(expiryDate) // 토큰 만료 시간
//                .signWith(key, SignatureAlgorithm.HS256)
                .signWith(key) // 서명 (Key 객체만 전달, 알고리즘은 Key에 내장)
                .compact(); // JWT 생성 및 문자열로 변환
    }

    // Access Token 생성
    public String generateToken(User user) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + EXPIRATION);

        return Jwts.builder()
                .setSubject(String.valueOf(user.getCouple().getId()))// 커플 식별자(coupleId)
//                .claim("coupleId", user.getCouple().getId())
//                .claim("id", user.getId())
                .setIssuedAt(now) // 토큰 발급 시간
                .setExpiration(expiryDate) // 토큰 만료 시간
//                .signWith(key, SignatureAlgorithm.HS256)
                .signWith(key) // 서명 (Key 객체만 전달, 알고리즘은 Key에 내장)
                .compact(); // JWT 생성 및 문자열로 변환
    }


    // Refresh Token 생성
    public String generateRefreshToken() {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + REFRESH_TOKEN_EXPIRATION);

        return Jwts.builder()
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(key)
                .compact();
    }

    public boolean validateToken(String token) {
        try {
            // Jwts.parser()로 파서 빌더를 얻고, verifyWith(key)로 서명 검증 키 설정
            // parseSignedClaims(token)으로 토큰을 파싱하고 유효성 검증까지 수행
            Jwts.parserBuilder()
                    .setSigningKey(key)  // key 설정
                    .build()             // parser 생성
                    .parseClaimsJws(token) // 토큰 파싱
                    .getBody()
                    .getSubject();

            return true;
        } catch (SecurityException | MalformedJwtException e) {
            log.error("Invalid JWT token: 유효하지 않은 JWT 토큰 입니다.");
        } catch (ExpiredJwtException e) {
            log.error("Expired JWT token: 만료된 JWT 토큰 입니다.");
        } catch (UnsupportedJwtException e) {
            log.error("Unsupported JWT token: 지원되지 않는 JWT 토큰 입니다.");
        } catch (IllegalArgumentException e) {
            log.error("JWT claims is empty: 잘못된 JWT 토큰 입니다.");
        }
        return false;
    }

    // Request Header에서 JWT 토큰 추출 (Bearer 접두사 제거)
    public String resolveToken(String authHeader) {
        if (StringUtils.hasText(authHeader) && authHeader.startsWith(BEARER_PREFIX)) {
            return authHeader.substring(BEARER_PREFIX.length());
        }
        return null;
    }

    // Refresh Token 만료 시간 getter (밀리초 단위 반환)
    public long getRefreshTokenExpiration() {
        return REFRESH_TOKEN_EXPIRATION;
    }
    
    // coupleId String값 추출
    public String getUsernameFromToken(String token) {
        try {
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
            return claims.getSubject();
        } catch (Exception e) {
            return null;
        }
    }

    // coupleId 추출
//    public Long getCoupleId(String token) {
//        try {
//            Object coupleIdObj = Jwts.parserBuilder()
//                    .setSigningKey(key)
//                    .build().parseClaimsJws(token)
//                    .getBody()
//                    .get("coupleId");
//            if(coupleIdObj instanceof Integer) { // json parser는 기본 int로 처리
//                return ((Integer) coupleIdObj).longValue();
//            }
//            return (Long) coupleIdObj;
//        } catch (JwtException e) {
//            return null;
//        }
//    }

    // id 추출
//    public Long getId(String token) {
//        try {
//            Object idObj = Jwts.parserBuilder()
//                    .setSigningKey(key)
//                    .build().parseClaimsJws(token)
//                    .getBody()
//                    .get("id");
//            if(idObj instanceof Integer) { // json parser는 기본 int로 처리
//                return ((Integer) idObj).longValue();
//            }
//            return (Long) idObj;
//        } catch (JwtException e) {
//            return null;
//        }
//    }
}
