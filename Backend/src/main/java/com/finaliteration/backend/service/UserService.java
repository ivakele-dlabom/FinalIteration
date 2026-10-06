package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.UpdateUserRequest;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.BadgeEarnedRepository;
import com.finaliteration.backend.repository.FriendListRepository;
import com.finaliteration.backend.repository.GroupMembershipRepository;
import com.finaliteration.backend.repository.UserRepository;
import com.finaliteration.backend.service.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final FriendListRepository friendListRepository;
    private final BadgeEarnedRepository badgeEarnedRepository;
    private final GroupMembershipRepository groupMembershipRepository;

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
    }

    public User updateUser(String email, UpdateUserRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (request.getUsername() != null && !request.getUsername().isBlank()) {
            user.setUsername(request.getUsername());
        }
        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            user.setEmail(request.getEmail());
        }
        if (request.getUserBio() != null) {
            user.setUserBio(request.getUserBio());
        }

        return userRepository.save(user);
    }

    public User updateUserWithIcon(String email, String username, String newEmail, String userBio, MultipartFile icon) throws IOException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (username != null && !username.isBlank()) {
            user.setUsername(username);
        }
        if (newEmail != null && !newEmail.isBlank()) {
            user.setEmail(newEmail);
        }
        if (userBio != null) {
            user.setUserBio(userBio);
        }
        if (icon != null && !icon.isEmpty()) {
            user.setUserIcon(icon.getBytes());
        }

        return userRepository.save(user);
    }

    public byte[] getUserIcon(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        return user.getUserIcon();
    }

    public String getUserEmailByUserId(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        return user.getEmail();
    }

    public Map<String, Integer> getProfileStats(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        Integer userId = user.getUserId();

        int friends = friendListRepository.findByUser1IdOrUser2Id(userId, userId).size();
        int badges = badgeEarnedRepository.findByUserId(userId).size();
        int chatRooms = groupMembershipRepository.findByUserId(userId).size();

        return Map.of(
                "friends", friends,
                "badges", badges,
                "chatRooms", chatRooms
        );
    }

    public void deleteUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        userRepository.delete(user);
    }

    public User getCurrentUser(String token) {
        // Strip "Bearer " prefix if present
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        String email = jwtService.extractUsername(token);
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
    }
}
