package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.NotificationResponse;
import com.finaliteration.backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping("/{email}")
    public ResponseEntity<List<NotificationResponse>> getNotifications(@PathVariable String email) {
        return ResponseEntity.ok(notificationService.getNotificationsForUser(email));
    }

    @DeleteMapping("/{email}/clear")
    public ResponseEntity<Void> clearAll(@PathVariable String email) {
        notificationService.clearAllForUser(email);
        return ResponseEntity.noContent().build();
    }
    @DeleteMapping("/{email}/{notificationId}")
    public ResponseEntity<Void> deleteOne(@PathVariable String email,@PathVariable Integer notificationId) {
        notificationService.deleteOneForUser(email,notificationId);
        return ResponseEntity.noContent().build();
    }
}