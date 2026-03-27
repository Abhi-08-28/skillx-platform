package com.skillx.controller;

import com.skillx.model.User;
import com.skillx.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/debug")
public class DebugController {

    @Autowired
    private UserService userService;

    @GetMapping("/users")
    public ResponseEntity<List<String>> getUsers() {
        List<User> users = userService.findAll();
        List<String> userEmails = users.stream()
            .map(User::getEmail)
            .collect(Collectors.toList());
        return ResponseEntity.ok(userEmails);
    }
}
