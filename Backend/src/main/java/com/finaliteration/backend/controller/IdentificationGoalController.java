package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.CreateGoalRequest;
import com.finaliteration.backend.dto.GoalProgressResponse;
import com.finaliteration.backend.model.IdentificationGoal;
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

    @PostMapping
    public ResponseEntity<IdentificationGoal> createGoal(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody CreateGoalRequest request
    ) {
        String token = authHeader.startsWith("Bearer ") ? authHeader.substring(7) : authHeader;
        IdentificationGoal goal = goalService.createGoal(token, request);
        return ResponseEntity.ok(goal);
    }

    @GetMapping
    public ResponseEntity<List<GoalProgressResponse>>getMyGoals(
            @RequestHeader("Authorization")String authHeader
    ){
        String token=authHeader.startsWith("Bearer ") ? authHeader.substring(7): authHeader;
        return ResponseEntity.ok(goalService.getGoalsForUser(token));
    }
}