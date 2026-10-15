package com.finaliteration.backend.controller;

import com.finaliteration.backend.service.ActivityNotificationScheduler;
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
    private final ActivityNotificationScheduler activityNotificationScheduler;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/trigger-quiz-notifications")
    public ResponseEntity<String> trigger() {
        quizNotificationScheduler.runNotificationCheck();
        return ResponseEntity.ok("Notification check triggered");
    }

    // Runs both activity checks (day-of and 1-hour-before) on demand.
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/trigger-activity-notifications")
    public ResponseEntity<String> triggerActivityNotifications() {
        activityNotificationScheduler.runNotificationCheck();
        return ResponseEntity.ok("Activity notification check triggered");
    }

    // Runs only the day-of (ACTIVITY_DAY) check.
    @PostMapping("/trigger-activity-day")
    public ResponseEntity<String> triggerActivityDay() {
        activityNotificationScheduler.notifyActivityStartingToday();
        return ResponseEntity.ok("Activity day-of notification check triggered");
    }

    // Runs only the 1-hour-before (ACTIVITY_SOON) check.
    @PostMapping("/trigger-activity-soon")
    public ResponseEntity<String> triggerActivitySoon() {
        activityNotificationScheduler.notifyActivityStartingSoon();
        return ResponseEntity.ok("Activity starting-soon notification check triggered");
    }
}
