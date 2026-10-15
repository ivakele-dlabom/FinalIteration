package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.NotificationResponse;
import com.finaliteration.backend.model.Notification;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.model.UserNotification;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;

    public List<NotificationResponse> getNotificationsForUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        List<UserNotification> links = userNotificationRepository.findByUserId(user.getUserId());

        return links.stream()
                .map(link -> notificationRepository.findById(link.getNotificationId())
                        .orElse(null))
                .filter(java.util.Objects::nonNull)
                .sorted((a, b) -> b.getDateToSend().compareTo(a.getDateToSend())) // newest first
                .map(this::toResponse)
                .toList();
    }

    public void clearAllForUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        List<UserNotification> links = userNotificationRepository.findByUserId(user.getUserId());
        userNotificationRepository.deleteAll(links);
    }

    private NotificationResponse toResponse(Notification notification) {
        return NotificationResponse.builder()
                .notificationId(notification.getNotificationId())
                .description(notification.getDescription())
                .type(notification.getType())
                .dateToSend(notification.getDateToSend())
                .timeToSend(notification.getTimeToSend())
                .senderEmail(notification.getSender() != null ? notification.getSender().getEmail() : null)
                .build();
    }

    public void deleteOneForUser(String email,Integer notificationId){
        User user=userRepository.findByEmail(email).orElseThrow(()->new RuntimeException("User with email: " + email + "not found"));
        userNotificationRepository.deleteByUserIdAndNotificationId(user.getUserId(),notificationId);
    }
}