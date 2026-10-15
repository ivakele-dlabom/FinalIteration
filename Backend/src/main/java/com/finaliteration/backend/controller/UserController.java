package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.UpdateUserRequest;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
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
//        logger.info("User: {}", user);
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

    @PutMapping(value = "/{email}/profile", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, String>> updateProfile(
            @PathVariable String email,
            @RequestParam(value = "username", required = false) String username,
            @RequestParam(value = "email", required = false) String newEmail,
            @RequestParam(value = "userBio", required = false) String userBio,
            @RequestParam(value = "icon", required = false) MultipartFile icon
    ) {
        try {
            User updated = userService.updateUserWithIcon(email, username, newEmail, userBio, icon);
            return ResponseEntity.ok(Map.of(
                    "userId", updated.getUserId().toString(),
                    "username", updated.getUsername(),
                    "email", updated.getEmail(),
                    "userRole", updated.getUserRole(),
                    "userBio", updated.getUserBio() != null ? updated.getUserBio() : ""
            ));
        } catch (IOException e) {
            logger.error("Could not read the uploaded profile image for {}", email, e);
            return ResponseEntity.internalServerError().body(Map.of("error", "Could not process the uploaded image"));
        } catch (RuntimeException e) {
            // Check if image is too large
            logger.error("Failed to update profile for {}", email, e);
            return ResponseEntity.badRequest().body(Map.of("error",
                    e.getMessage() != null ? e.getMessage() : "Failed to update profile"));
        }
    }

    @GetMapping("/{email}/icon")
    public ResponseEntity<byte[]> getUserIcon(@PathVariable String email) {
        byte[] icon = userService.getUserIcon(email);
        if (icon == null || icon.length == 0) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .body(icon);
    }
}
