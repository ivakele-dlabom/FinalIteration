package com.finaliteration.backend.service;

import com.finaliteration.backend.model.BadgeEarned;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.BadgeEarnedRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BadgeEarnedService {

    private final BadgeEarnedRepository badgeEarnedRepository;
    private final UserRepository userRepository;

    public List<BadgeEarned> getBadgesEarnedByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        return badgeEarnedRepository.findByUserId(user.getUserId());
    }
}
