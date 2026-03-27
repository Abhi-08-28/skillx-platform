package com.skillx.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Document(collection = "users")
public class User {
    @Id
    private String id;
    
    @Field
    private String name;
    
    private String username;
    
    private String email;
    
    @Field
    private String phone;
    
    @Field
    private String password;
    
    @Field
    private String bio;
    
    @Field("skills")
    private List<String> skills = List.of();
    
    @Field("skillsWantToLearn")
    private List<String> skillsWantToLearn = List.of();
    
    @Field("refreshTokens")
    private List<String> refreshTokens = List.of();
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
