package com.finaliteration.backend.service;

import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.model.IdentificationGoal;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.IdentificationGoalRepository;
import com.finaliteration.backend.repository.SightingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class IdentificationGoalService {
    private final IdentificationGoalRepository goalRepository;
    private final SightingRepository sightingRepository;

    public IdentificationGoal createGoal(User user, AnimalGroup animalGroup, Integer goalNum) {
        IdentificationGoal goal = IdentificationGoal.builder()
                .user(user)
                .animalGroup(animalGroup)
                .goalNum(goalNum)
                .build();
        return goalRepository.save(goal);
    }

    public List<GoalProgress> getGoalsWithProgress(User user) {
        List<IdentificationGoal> goals = goalRepository.findByUser(user);
        return goals.stream()
                .map(g -> {
                    long count = sightingRepository.countByUserAndAnimalGroup(user, g.getAnimalGroup());
                    boolean completed = count >= g.getGoalNum();
                    return new GoalProgress(g, count, completed);
                })
                .collect(Collectors.toList());
    }

    // Simple response wrapper since progress isn't stored on the entity
    public record GoalProgress(IdentificationGoal goal, long progress, boolean completed) {}
}
