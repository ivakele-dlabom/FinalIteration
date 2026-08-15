package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.request.UpdateUserRequest;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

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
}
