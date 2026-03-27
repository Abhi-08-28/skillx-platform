package com.skillx.dto;

import com.skillx.model.User;
import com.fasterxml.jackson.annotation.JsonInclude;

import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class UserResponse {

    private String id;
    private String name;
    private String email;
    private String username;
    private String phone;
    private String bio;

    // 🔥 ADD THESE
    private List<String> skills;
    private List<String> skillsWantToLearn;

    // ✅ Constructor
    public UserResponse(User user) {
        this.id = user.getId();
        this.name = user.getName();
        this.email = user.getEmail();
        this.username = user.getUsername();
        this.phone = user.getPhone();
        this.bio = user.getBio();

        // 🔥 IMPORTANT
        this.skills = user.getSkills();
        this.skillsWantToLearn = user.getSkillsWantToLearn();
    }

    public UserResponse(String id2, String name2, String email2) {
        //TODO Auto-generated constructor stub
    }

    // ✅ Getters
    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getUsername() {
        return username;
    }

    public String getPhone() {
        return phone;
    }

    public String getBio() {
        return bio;
    }

    public List<String> getSkills() {
        return skills;
    }

    public List<String> getSkillsWantToLearn() {
        return skillsWantToLearn;
    }
}