package com.finaliteration.backend.service;

import com.finaliteration.backend.model.*;
import com.finaliteration.backend.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class QuizNotificationScheduler {

    private final QuizRepository quizRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final UserRepository userRepository;
    private final ChallengeWinnerService challengeWinnerService;


    @Scheduled(cron = "0 0 0 * * *") // runs once daily at midnight
    public void checkQuizNotifications() {
        LocalDate today = LocalDate.now();
        LocalDateTime startOfDay = today.atStartOfDay();
        LocalDateTime endOfDay = today.atTime(LocalTime.MAX);

        notifyOpeningChallengeQuizzes(startOfDay, endOfDay);
        notifyClosingQuizzes(startOfDay, endOfDay);
    }

//    @Scheduled(cron = "0 0 * * * *") // runs at the top of every hour
//    public void awardChallengeQuizWinners() {
//        List<Quiz> closedQuizzes = quizRepository.findClosedChallengeQuizzes(LocalDateTime.now());
//        for (Quiz quiz : closedQuizzes) {
//            try {
//                badgeCriteriaService.checkQuizWinnerBadges(quiz);
//            } catch (Exception e) {
//                log.error("Could not determine the winner for challenge quiz {}", quiz.getId(), e);
//            }
//        }
//    }

    @Scheduled(cron = "0 * * * * *")
    public void awardChallengeQuizWinners(){
        for (Quiz quiz: quizRepository.findClosedChallengeQuizzesAwaitingWinner(LocalDateTime.now())){
            try{
                challengeWinnerService.determineWinner(quiz);
            }catch(Exception e){
                log.error("Could not determine the winner for the challenge quiz {}",quiz.getId(),e);
            }
        }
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