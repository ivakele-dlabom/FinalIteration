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

    // badges the user has earned but not yet been shown the popup for
    public List<BadgeEarned> getUnseenBadges(User user) {
        return badgeEarnedRepository.findByUserIdAndSeenFalse(user.getUserId());
    }

   @Transactional
    public void markSeen(User user, Integer badgeId) {
        BadgeEarned earned = badgeEarnedRepository.findById(new BadgeEarnedId(badgeId, user.getUserId()))
                .orElseThrow(() -> new ResourceNotFoundException("Badge " + badgeId + " has not been earned by this user"));
        if (!earned.isSeen()) {
            earned.setSeen(true);
            badgeEarnedRepository.save(earned);
        }
    }
 @Transactional
    public BadgeEarnedResponse awardBadge(User user, Integer badgeId) {
        Badge badge = badgeRepository.findById(badgeId)
                .orElseThrow(() -> new ResourceNotFoundException("Badge not found with id " + badgeId));

        LocalDate today = LocalDate.now();
        badgeEarnedRepository.insertIfAbsent(badgeId, user.getUserId(), today);
        LocalDate dateEarned = badgeEarnedRepository
                .findById(new BadgeEarnedId(badgeId, user.getUserId()))
                .map(BadgeEarned::getDateEarned)
                .orElse(today);

        return buildResponse(badge, dateEarned);
    }

    private BadgeEarnedResponse buildResponse(Badge badge, LocalDate dateEarned) {
        return BadgeEarnedResponse.builder()
                .badgeId(badge.getBadgeId())
                .badgeName(badge.getBadgeName())
                .badgeDescription(badge.getBadgeDescription())
                .badgeImgURL("/api/badges/" + badge.getBadgeId() + "/image")
                .dateEarned(dateEarned)
                .build();
    }
}