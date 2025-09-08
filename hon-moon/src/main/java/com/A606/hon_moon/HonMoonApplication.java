package com.A606.hon_moon;

import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@Slf4j
@SpringBootApplication
public class HonMoonApplication {

	public static void main(String[] args) {
		SpringApplication.run(HonMoonApplication.class, args);
		log.info("Hello This is Hon-Moon Backend!");
	}

}
