package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.BadgeEarnedResponse;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.Badge;
import com.finaliteration.backend.model.BadgeEarned;
import com.finaliteration.backend.model.BadgeEarnedId;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.BadgeEarnedRepository;
import com.finaliteration.backend.repository.BadgeRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BadgeEarnedService {

    private final BadgeEarnedRepository badgeEarnedRepository;
    private final BadgeRepository badgeRepository;
    private final UserRepository userRepository;

    public List<BadgeEarned> getBadgesEarnedByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
        return badgeEarnedRepository.findByUserId(user.getUserId());
    }
    @Transactional
    public BadgeEarnedResponse awardBadge(User user, Integer badgeId) {
        BadgeEarnedId id = new BadgeEarnedId(badgeId, user.getUserId());

        if (badgeEarnedRepository.existsById(id)) {
            return badgeEarnedRepository.findById(id)
                    .map(BadgeEarnedResponse::from)
                    .orElseThrow();
        }

        Badge badge = badgeRepository.findById(badgeId)
                .orElseThrow(() -> new ResourceNotFoundException("Badge not found with id " + badgeId));

        BadgeEarned badgeEarned = BadgeEarned.builder()
                .badgeId(badge.getBadgeId())
                .userId(user.getUserId())
                .dateEarned(LocalDate.now())
                .build();

        BadgeEarned saved = badgeEarnedRepository.save(badgeEarned);
        return BadgeEarnedResponse.from(saved);
    }

    // Convenience overload for callers that only know the badge by name (e.g. D400's "Quiz Champion")
    @Transactional
    public BadgeEarnedResponse awardBadge(User user, String badgeName) {
        Badge badge = badgeRepository.findByBadgeName(badgeName)
                .orElseThrow(() -> new ResourceNotFoundException("Badge not found with name " + badgeName));
        return awardBadge(user, badge.getBadgeId());
    }
}