package com.skillx.service;

import com.skillx.model.User;
import com.skillx.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    public User createUser(User user) {
        String encodedPassword = passwordEncoder.encode(user.getPassword());
        System.out.println("[DEBUG] UserService.createUser - email: " + user.getEmail() + ", encoded password length=" + encodedPassword.length());
        user.setPassword(encodedPassword);
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }
    
    public Optional<User> findById(String id) {
        return userRepository.findById(id);
    }
    
    public Optional<User> findByEmail(String email) {
        System.out.println("[DEBUG] UserService.findByEmail called with: " + email);
        Optional<User> user = userRepository.findByEmail(email);
        System.out.println("[DEBUG] User found: " + (user.isPresent() ? "YES (id=" + user.get().getId() + ")" : "NO"));
        return user;
    }
    
    public Optional<User> findByRefreshToken(String refreshToken) {
        return userRepository.findByRefreshTokensContaining(refreshToken);
    }
    
    public User save(User user) {
        user.setUpdatedAt(LocalDateTime.now());
        return userRepository.save(user);
    }
    
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }
    
    public List<User> findAll() {
        return userRepository.findAll();
    }
}
