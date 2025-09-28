package com.A606.hon_moon.global.common.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig { // Web MVC 설정 - CORS 설정, Cross-Origin 허용

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) { // CORS(Cross-Origin Resource Sharing) 설정
                registry.addMapping("/**")   // 모든 API 경로에 CORS 적용
                        .allowedOriginPatterns("*") // 모든 도메인에서 접근 허용 (개발용, 나중에 배포 시 도메인 제한 권장)
                        .allowedMethods("GET","POST","PUT","DELETE","OPTIONS") // 허용할 HTTP 메서드 지정
                        .allowedHeaders("*")
                        .exposedHeaders("Authorization");
            }
        };
    }
}
