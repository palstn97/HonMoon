package com.A606.hon_moon.global.common.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@Configuration
@EnableJpaAuditing  // @CreatedDate, @LastModifiedDate 사용 가능
public class JpaConfig {
}
