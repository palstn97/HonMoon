package com.A606.hon_moon.global.common.config;

import com.A606.hon_moon.global.auth.CoupleAuthenticationProvider;
import com.A606.hon_moon.global.common.filter.JwtFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor // final 필드들을 주입받는 생성자 자동 생성
public class SecurityConfig { // Spring Security 설정 - 인증/인가 정책, CSRF, PasswordEncoder

    private final JwtFilter jwtFilter; // @Component 어노테이션이 있는 JwtFilter를 직접 주입받음
    private final UserDetailsService userDetailsService;
    private final CoupleAuthenticationProvider coupleAuthenticationProvider;

    @Bean
    public AuthenticationManager authenticationManager(HttpSecurity http) throws Exception {
        return http.getSharedObject(AuthenticationManagerBuilder.class)
                .authenticationProvider(coupleAuthenticationProvider)
                .build();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(httpSecurityCorsConfigurer -> httpSecurityCorsConfigurer.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable()) // REST API에서는 CSRF 비활성화
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/login").permitAll() // 로그인 요청 허용
                        .requestMatchers("/api/users/signup").permitAll() // 회원가입 요청 허용
                        .requestMatchers("/api/couple/invite").permitAll() // 커플 초대코드 요청 허용
                        .requestMatchers("/api/couple/invite/accept/*").permitAll() // 커플 초대 수락 요청 허용
                        .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll() // swagger 요청 허용
                        .requestMatchers("/api/checklist/**").permitAll() // 체크리스트 엔드포인트 허용
                        .requestMatchers("/images/**").permitAll() // 이미지 허용
                        .anyRequest().authenticated() // 나머지 모든 요청은 인증 필요
                )
                // 커스텀 필터 등록: JwtFilter를 UsernamePasswordAuthenticationFilter 이전에 추가
                // 클라이언트에서 보낸 JWT 토큰을 먼저 검증하고 인증 처리
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("*"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setExposedHeaders(List.of("*"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
