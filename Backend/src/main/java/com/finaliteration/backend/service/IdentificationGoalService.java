package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.CreateGoalRequest;
import com.finaliteration.backend.dto.GoalProgressResponse;
import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.model.IdentificationGoal;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.AnimalGroupRepository;
import com.finaliteration.backend.repository.IdentificationGoalRepository;
import com.finaliteration.backend.repository.SightingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IdentificationGoalService {

    private final IdentificationGoalRepository goalRepository;
    private final AnimalGroupRepository animalGroupRepository;
    private final UserService userService;
    private final SightingRepository sightingRepository;


    public IdentificationGoal createGoal(String token, CreateGoalRequest request) {
        User user = userService.getCurrentUser(token);

        AnimalGroup animalGroup = null;
        if (request.getAnimalGroupId() != null) {
            animalGroup = animalGroupRepository.findById(request.getAnimalGroupId())
                    .orElseThrow(() -> new RuntimeException(
                            "Animal group not found with id: " + request.getAnimalGroupId()));
        }

        IdentificationGoal goal = IdentificationGoal.builder()
                .user(user)
                .animalGroup(animalGroup)
                .goalName(request.getGoalName())
                .goalDescription(request.getGoalDescription())
                .goalNum(request.getGoalNum())
                .build();

        return goalRepository.save(goal);
    }
    //identification goals
    public List<GoalProgressResponse>getGoalsForUser(String token){
        User user=userService.getCurrentUser(token);
        int count= (int) sightingRepository.countDistinctSpeciesByUserId(user.getUserId());
        return goalRepository.findByUser_UserId(user.getUserId()).stream()
                .map(goal->GoalProgressResponse.from(goal,Math.min(count,goal.getGoalNum())))
                .toList();
    }
}