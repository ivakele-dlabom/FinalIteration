package com.finaliteration.backend.service;

import com.finaliteration.backend.model.*;
import com.finaliteration.backend.repository.BadgeRepository;
import com.finaliteration.backend.repository.QuizAttemptRepository;
import com.finaliteration.backend.repository.SightingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BadgeCriteriaService {
    private final BadgeRepository badgeRepository;
    private final SightingRepository sightingRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final BadgeEarnedService badgeEarnedService;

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
    @Transactional
    public void checkQuizWinnerBadges(Quiz quiz) {
        List<Badge> candidates = badgeRepository.findByCriteriaType(BadgeCriteriaType.QUIZ_CHALLENGE_WIN);

        if (candidates.isEmpty()) {
            return;
        }
        Optional<QuizAttempt> winningAttempt =
                quizAttemptRepository.findFirstByQuizIdOrderByResultDesc(quiz.getId());

        if (winningAttempt.isEmpty()) {
            return;
        }
        User winner = winningAttempt.get().getUser();
        for (Badge badge : candidates) {
            badgeEarnedService.awardBadge(winner, badge.getBadgeId());
        }
    }
}