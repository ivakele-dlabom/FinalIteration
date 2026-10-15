package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.BadgeProgressResponse;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.*;
import com.finaliteration.backend.repository.BadgeRepository;
import com.finaliteration.backend.repository.QuizAttemptRepository;
import com.finaliteration.backend.repository.SightingRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BadgeCriteriaService {
    private final BadgeRepository badgeRepository;
    private final SightingRepository sightingRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final BadgeEarnedService badgeEarnedService;
    private final UserRepository userRepository;

    @Transactional
    public void checkSightingBadges(User user, AnimalGroup animalGroup) {
        List<Badge> candidates = badgeRepository.findByCriteriaTypeAndAnimalGroup(
                BadgeCriteriaType.SIGHTING_COUNT, animalGroup);
        if (candidates.isEmpty()) {
            return;
        }
        long count = sightingRepository.countByUserAndAnimalGroup(user, animalGroup);

        for (Badge badge : candidates) {
            if (badge.getRequiredCount() != null && count >= badge.getRequiredCount()) {
                badgeEarnedService.awardBadge(user, badge.getBadgeId());
            }
        }
    }

//    @Transactional
//    public void checkQuizWinnerBadges(Quiz quiz) {
//        List<Badge> candidates = badgeRepository.findByCriteriaType(BadgeCriteriaType.QUIZ_CHALLENGE_WIN);
//
//        if (candidates.isEmpty()) {
//            return;
//        }
//        Optional<QuizAttempt> winningAttempt =
//                quizAttemptRepository.findFirstByQuizIdOrderByResultDesc(quiz.getId());
//
//        if (winningAttempt.isEmpty()) {
//            return;
//        }
//        User winner = winningAttempt.get().getUser();
//        for (Badge badge : candidates) {
//            badgeEarnedService.awardBadge(winner, badge.getBadgeId());
//        }
//    }
    @Transactional
    public void awardQuizWinnerBadges(User winner) {
        for (Badge badge:badgeRepository.findByCriteriaType(BadgeCriteriaType.QUIZ_CHALLENGE_WIN)){
            badgeEarnedService.awardBadge(winner,badge.getBadgeId());
        }
    }

    @Transactional(readOnly = true)
    public List<BadgeProgressResponse> getClosestBadgeProgress(String email, int limit) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));

        Set<Integer> earnedIds = badgeEarnedService.getBadgesEarnedByEmail(email).stream()
                .map(BadgeEarned::getBadgeId)
                .collect(Collectors.toSet());

        return badgeRepository.findByCriteriaType(BadgeCriteriaType.SIGHTING_COUNT).stream()
                .filter(badge -> !earnedIds.contains(badge.getBadgeId()))
                .filter(badge -> badge.getAnimalGroup() != null
                        && badge.getRequiredCount() != null
                        && badge.getRequiredCount() > 0)
                .map(badge -> {
                    long count = sightingRepository.countByUserAndAnimalGroup(user, badge.getAnimalGroup());
                    return BadgeProgressResponse.builder()
                            .badgeId(badge.getBadgeId())
                            .badgeName(badge.getBadgeName())
                            .animalGroupName(badge.getAnimalGroup().getAnName())
                            .current(Math.min(count, badge.getRequiredCount()))
                            .required(badge.getRequiredCount())
                            .build();
                })
                .sorted(Comparator
                        .comparingDouble((BadgeProgressResponse p) -> (double) p.getCurrent() / p.getRequired())
                        .reversed()
                        .thenComparingLong(p -> p.getRequired() - p.getCurrent()))
                .limit(limit)
                .toList();
    }
    @Transactional(readOnly = true)
    public List<BadgeProgressResponse> getAllBadgeProgress(User user) {
        return badgeRepository.findByCriteriaType(BadgeCriteriaType.SIGHTING_COUNT).stream()
                .filter(badge -> badge.getAnimalGroup() != null
                        && badge.getRequiredCount() != null
                        && badge.getRequiredCount() > 0)
                .map(badge -> {
                    long count = sightingRepository.countByUserAndAnimalGroup(user, badge.getAnimalGroup());
                    return BadgeProgressResponse.builder()
                            .badgeId(badge.getBadgeId())
                            .badgeName(badge.getBadgeName())
                            .animalGroupName(badge.getAnimalGroup().getAnName())
                            .current(Math.min(count, badge.getRequiredCount()))
                            .required(badge.getRequiredCount())
                            .build();
                })
                .toList();
    }

    @Transactional
    public void syncSightingBadgesByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));

        for (Badge badge : badgeRepository.findByCriteriaType(BadgeCriteriaType.SIGHTING_COUNT)) {
            if (badge.getAnimalGroup() == null || badge.getRequiredCount() == null) {
                continue;
            }
            long count = sightingRepository.countByUserAndAnimalGroup(user, badge.getAnimalGroup());
            if (count >= badge.getRequiredCount()) {
                badgeEarnedService.awardBadge(user, badge.getBadgeId()); // safe to repeat: returns the existing row if already earned
            }
        }
    }
}