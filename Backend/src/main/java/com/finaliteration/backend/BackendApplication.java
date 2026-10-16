package com.finaliteration.backend;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class BackendApplication {


	public static void main(String[] args) {

		// Load variables from a local .env when present (local dev), but don't
		// fail when it's missing. In Docker the variables are provided as real
		// environment variables, so a .env file isn't required there.
		Dotenv dotenv = Dotenv.configure()
				.ignoreIfMissing()
				.load();
		dotenv.entries().forEach(dotenvEntry ->
				System.setProperty(dotenvEntry.getKey(), dotenvEntry.getValue()));
		SpringApplication.run(BackendApplication.class, args);
	}

}
