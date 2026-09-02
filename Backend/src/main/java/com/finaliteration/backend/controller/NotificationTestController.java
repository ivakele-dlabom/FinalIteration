package com.finaliteration.backend.controller;

import com.finaliteration.backend.service.QuizNotificationScheduler;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
@RequiredArgsConstructor
public class NotificationTestController {

    private final QuizNotificationScheduler quizNotificationScheduler;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/trigger-quiz-notifications")
    public ResponseEntity<String> trigger() {
        quizNotificationScheduler.runNotificationCheck();
        return ResponseEntity.ok("Notification check triggered");
    }
}