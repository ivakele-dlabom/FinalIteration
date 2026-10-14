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

import java.time.LocalDate;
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
                .createdDate(LocalDate.now())
                .build();

        return goalRepository.save(goal);
    }

    public List<GoalProgressResponse>getGoalsForUser(String token){
        User user=userService.getCurrentUser(token);
        Integer userId=user.getUserId();

        return goalRepository.findByUser_UserId(userId).stream()
                .map(goal->{
                    LocalDate since=goal.getCreatedDate()!=null ? goal.getCreatedDate() : LocalDate.of(2000,1,1);
                    long count = goal.getAnimalGroup() != null
                            ? sightingRepository.countDistinctSpeciesInGroupSince(userId, goal.getAnimalGroup(), since)
                            : sightingRepository.countDistinctSpeciesSince(userId, since);


                     return GoalProgressResponse.from(goal,(int) Math.min(count,goal.getGoalNum()));
                })
                .toList();

    }
}