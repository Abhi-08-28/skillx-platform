package com.skillx.controller;

import com.skillx.dto.UserResponse;
import com.skillx.model.User;
import com.skillx.service.JwtService;
import com.skillx.service.UserService;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/user")
public class ProfileController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtService jwtService;

    @GetMapping("/profile/{id}")
    public ResponseEntity<Object> getProfile(@PathVariable String id, HttpServletRequest request) {
        System.out.println("[DEBUG] ProfileController.getProfile called for id: " + id);
        try {
            String authHeader = request.getHeader("Authorization");
            System.out.println(
                    "[DEBUG] Auth header: " + (authHeader != null ? authHeader.substring(0, 20) + "..." : "null"));
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                System.out.println("[DEBUG] No/invalid auth header");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "No token provided"));
            }

            String token = authHeader.substring(7);
            System.out.println("🔥 BEFORE TOKEN EXTRACT");
            String userId = jwtService.extractUserId(token);
            System.out.println("🔥 AFTER TOKEN EXTRACT");
            System.out.println(
                    "[DEBUG] Token userId: " + userId + ", requested id: " + id + ", match: " + userId.equals(id));

            if (!userId.equals(id)) {
                System.out.println("[DEBUG] User ID mismatch");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "Unauthorized access"));
            }

            User user = userService.findById(id)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            System.out.println("[DEBUG] User found: " + user.getName() + " (" + user.getEmail() + ")");

            UserResponse response = new UserResponse(user);
            System.out.println("[DEBUG] Returning UserResponse: " + response.getName());
            System.out.println("🔥 FINAL RESPONSE: " + response.getName());
            return ResponseEntity.ok().body(response);
        } catch (Exception e) {
            System.out.println("❌ ERROR OCCURRED:");
            e.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of(
                            "error", "Exception occurred",
                            "message", e.getMessage()));
        }
    }
}
