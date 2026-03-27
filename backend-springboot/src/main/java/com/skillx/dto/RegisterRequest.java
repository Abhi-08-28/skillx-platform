package com.skillx.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

public class RegisterRequest {
    
    @NotBlank(message = "Name is required") @Size(min = 2, max = 50)
    private String name;
    
    @NotBlank(message = "Username is required") @Size(min = 3, max = 20, message = "Username must be 3-20 chars")
    private String username;
    
    @NotBlank(message = "Email is required") @Email(message = "Valid email required")
    private String email;
    
    private String phone;
    
    @NotBlank(message = "Password is required") @Size(min = 6, message = "Password must be at least 6 chars")
    private String password;
    
    private String bio;
    
    private List<String> skills;
    
    private List<String> skillsWantToLearn;

    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    
    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }
    
    public List<String> getSkillsWantToLearn() { return skillsWantToLearn; }
    public void setSkillsWantToLearn(List<String> skillsWantToLearn) { this.skillsWantToLearn = skillsWantToLearn; }
}
