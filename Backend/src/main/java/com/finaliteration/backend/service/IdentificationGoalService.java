package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.CreateGoalRequest;
import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.model.IdentificationGoal;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.AnimalGroupRepository;
import com.finaliteration.backend.repository.IdentificationGoalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class IdentificationGoalService {

    private final IdentificationGoalRepository goalRepository;
    private final AnimalGroupRepository animalGroupRepository;
    private final UserService userService;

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
}