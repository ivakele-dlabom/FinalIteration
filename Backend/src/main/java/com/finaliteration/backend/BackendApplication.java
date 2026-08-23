package com.finaliteration.backend;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BackendApplication {


	public static void main(String[] args) {

		Dotenv dotenv = Dotenv.load();
		dotenv.entries().forEach(dotenvEntry -> {
			System.setProperty(dotenvEntry.getKey(), dotenvEntry.getValue());
		});
		SpringApplication.run(BackendApplication.class, args);
	}

}
