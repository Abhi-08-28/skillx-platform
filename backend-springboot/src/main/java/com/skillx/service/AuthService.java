package com.skillx.service;

import com.skillx.dto.*;
import com.skillx.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class AuthService {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request) {
        System.out.println("[DEBUG] AuthService.register called for email: " + request.getEmail()
                + ", password length: " + request.getPassword().length());

        if (userService.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("User already exists");
        }

        User user = new User();
        user.setName(request.getName());
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setBio(request.getBio());
        user.setPassword(request.getPassword());

        user.setSkills(request.getSkills() != null ? request.getSkills() : Collections.emptyList());
        user.setSkillsWantToLearn(
                request.getSkillsWantToLearn() != null ? request.getSkillsWantToLearn() : Collections.emptyList());

        User savedUser = userService.createUser(user);

        String accessToken = jwtService.generateAccessToken(savedUser.getId());
        String refreshToken = jwtService.generateRefreshToken(savedUser.getId());

        savedUser.setRefreshTokens(Collections.singletonList(refreshToken));
        userService.save(savedUser);

        UserResponse userResponse = new UserResponse(savedUser.getId(), savedUser.getName(), savedUser.getEmail());

        return new AuthResponse("User registered successfully", userResponse, accessToken, refreshToken);
    }

    public AuthResponse login(AuthRequest request) {
        System.out.println("[DEBUG] AuthService.login called - Email: " + request.getEmail() + ", Password length: "
                + request.getPassword().length());
        User user = userService.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        boolean passwordMatch = passwordEncoder.matches(request.getPassword(), user.getPassword());
        System.out.println(
                "[DEBUG] Password match: " + passwordMatch + ", stored hash length: " + user.getPassword().length());
        if (!passwordMatch) {
            System.out.println("[DEBUG] Password NOT matching for user " + user.getEmail());
            throw new RuntimeException("Invalid credentials");
        }

        String accessToken = jwtService.generateAccessToken(user.getId());
        String refreshToken = jwtService.generateRefreshToken(user.getId());

        user.setRefreshTokens(Collections.singletonList(refreshToken));
        userService.save(user);

        UserResponse userResponse = new UserResponse(user);
        return new AuthResponse("Login successful", userResponse, accessToken, refreshToken);
    }

    public String refreshToken(String refreshToken) {
        User user = userService.findByRefreshToken(refreshToken)
                .orElseThrow(() -> new RuntimeException("Invalid refresh token"));

        jwtService.validateToken(refreshToken, user.getId());

        return jwtService.generateAccessToken(user.getId());
    }
}
