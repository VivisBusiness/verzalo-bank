package com.verzalo.bank;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration;

@SpringBootApplication(exclude = UserDetailsServiceAutoConfiguration.class)
public class VerzaloBankApiApplication {

	public static void main(String[] args) {
		SpringApplication.run(VerzaloBankApiApplication.class, args);
	}

}
