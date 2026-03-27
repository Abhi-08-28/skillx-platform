package com.skillx;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@SpringBootApplication
@EnableMongoRepositories
public class SkillxApplication {
    public static void main(String[] args) {
        SpringApplication.run(SkillxApplication.class, args);
        System.out.println("🚀 SkillX Backend started on http://localhost:8080/api");
        System.out.println("📋 Endpoints:");
        System.out.println("  POST /api/auth/register");
        System.out.println("  POST /api/auth/login");  
        System.out.println("  POST /api/auth/refresh");
        System.out.println("  GET  /api/user/profile/{id}");
    }
}
