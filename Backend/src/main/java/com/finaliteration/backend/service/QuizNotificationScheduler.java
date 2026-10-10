package com.finaliteration.backend.service;

import com.finaliteration.backend.model.*;
import com.finaliteration.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class QuizNotificationScheduler {

    private final QuizRepository quizRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final UserRepository userRepository;
    private final BadgeCriteriaService badgeCriteriaService;


    @Scheduled(cron = "0 0 0 * * *") // runs once daily at midnight
    public void checkQuizNotifications() {
        LocalDate today = LocalDate.now();
        LocalDateTime startOfDay = today.atStartOfDay();
        LocalDateTime endOfDay = today.atTime(LocalTime.MAX);

        notifyOpeningChallengeQuizzes(startOfDay, endOfDay);
        notifyClosingQuizzes(startOfDay, endOfDay);
    }

    private void notifyOpeningChallengeQuizzes(LocalDateTime start, LocalDateTime end) {
        List<Quiz> openingToday = quizRepository.findChallengeQuizzesOpeningBetween(start, end);
        for (Quiz quiz : openingToday) {
            String description = "Challenge Quiz Opens today! Opens at "
                    + quiz.getOpeningDate().toLocalTime();
            broadcastNotification(quiz.getCreatedBy(), description, "QUIZ_OPENING");
        }
    }
    public void runNotificationCheck() {
        checkQuizNotifications();
    }

    private void notifyClosingQuizzes(LocalDateTime start, LocalDateTime end) {
        List<Quiz> closingToday = quizRepository.findQuizzesClosingBetween(start, end);
        for (Quiz quiz : closingToday) {
            String description = quiz.getTitle() + " Closing today! Closes at "
                    + quiz.getClosingDate().toLocalTime();
            broadcastNotification(quiz.getCreatedBy(), description, "QUIZ_CLOSING");
        }
    }
    private void awardChallengeQuizWinners(LocalDateTime start, LocalDateTime end) {
        List<Quiz> closingToday = quizRepository.findQuizzesClosingBetween(start, end);
        for (Quiz quiz : closingToday) {
            if (quiz.getType() == QuizType.CHALLENGE) {
                badgeCriteriaService.checkQuizWinnerBadges(quiz);
            }
        }
    }
    private void broadcastNotification(User systemSender, String description, String type) {
        Notification notification = Notification.builder()
                .sender(systemSender)
                .recipient(systemSender)
                .description(description)
                .timeToSend(LocalTime.now())
                .dateToSend(LocalDate.now())
                .type(type)
                .build();

        notification = notificationRepository.save(notification);

        List<User> allUsers = userRepository.findAll();
        for (User user : allUsers) {
            UserNotification link = UserNotification.builder()
                    .userId(user.getUserId())
                    .notificationId(notification.getNotificationId())
                    .build();
            userNotificationRepository.save(link);
        }
    }
}