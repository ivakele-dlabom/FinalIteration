package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.model.IdentificationGoal;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.AnimalGroupRepository;
import com.finaliteration.backend.repository.UserRepository;
import com.finaliteration.backend.service.IdentificationGoalService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/goals")
@RequiredArgsConstructor
public class IdentificationGoalController {
    private final IdentificationGoalService goalService;
    private final UserRepository userRepository;
    private final AnimalGroupRepository animalGroupRepository;

    public record CreateGoalRequest(Integer userId, Integer animalGroupId, Integer goalNum) {}

    @PostMapping
    public ResponseEntity<IdentificationGoal> createGoal(@RequestBody CreateGoalRequest request) {
        User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        AnimalGroup animalGroup = animalGroupRepository.findById(request.animalGroupId())
                .orElseThrow(() -> new RuntimeException("AnimalGroup not found"));

        return ResponseEntity.ok(goalService.createGoal(user, animalGroup, request.goalNum()));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<IdentificationGoalService.GoalProgress>> getGoalsForUser(@PathVariable Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(goalService.getGoalsWithProgress(user));
    }
}
