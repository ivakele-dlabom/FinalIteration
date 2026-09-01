package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.UpdateUserRequest;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final Logger logger = LoggerFactory.getLogger(UserController.class);

    @GetMapping("/me")
    public ResponseEntity<Map<String, String>> getCurrentUser(@RequestHeader("Authorization") String authHeader) {
                String token = authHeader.startsWith("Bearer ") ? authHeader.substring(7) : authHeader;
        logger.info("Received token: {}", token);
        User user = userService.getCurrentUser(token);
        logger.info("User: {}", user);
        return ResponseEntity.ok(Map.of(
                "userId", user.getUserId().toString(),
                "username", user.getUsername(),
                "email", user.getEmail(),
                "userRole", user.getUserRole()
        ));
    }

    @GetMapping("/{email}")
    public ResponseEntity<Map<String, String>> getUser(@PathVariable String email) {
        User user = userService.getUserByEmail(email);
        return ResponseEntity.ok(Map.of(
                "username", user.getUsername(),
                "email", user.getEmail(),
                "userRole", user.getUserRole(),
                "userBio", user.getUserBio() != null ? user.getUserBio() : ""
        ));
    }

    @PutMapping("/{email}")
    public ResponseEntity<Map<String, String>> updateUser(
            @PathVariable String email,
            @RequestBody UpdateUserRequest request
    ) {
        User updated = userService.updateUser(email, request);
        return ResponseEntity.ok(Map.of(
            "userId", updated.getUserId().toString(),
            "username", updated.getUsername(),
                "email", updated.getEmail(),
                "userRole", updated.getUserRole(),
                "userBio", updated.getUserBio() != null ? updated.getUserBio() : ""
        ));
    }

    @DeleteMapping("/{email}")
    public ResponseEntity<Map<String, String>> deleteUser(@PathVariable String email) {
        userService.deleteUser(email);
        return ResponseEntity.ok(Map.of("message", "Profile deleted successfully"));
    }

    @GetMapping("/{userId}/email")
    public ResponseEntity<Map<String, String>> getUserEmail(@PathVariable Integer userId) {
        String email = userService.getUserEmailByUserId(userId);
        return ResponseEntity.ok(Map.of("email", email));
    }

    @GetMapping("/{email}/stats")
    public ResponseEntity<Map<String, Integer>> getProfileStats(@PathVariable String email) {
        return ResponseEntity.ok(userService.getProfileStats(email));
    }
}
