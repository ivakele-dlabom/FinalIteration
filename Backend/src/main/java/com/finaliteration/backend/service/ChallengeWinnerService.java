package com.finaliteration.backend.service;

import com.finaliteration.backend.model.*;
import com.finaliteration.backend.repository.ChallengeQuizRepository;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.QuizAttemptRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ChallengeWinnerService {
    private final ChallengeQuizRepository challengeQuizRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final BadgeCriteriaService badgeCriteriaService;

    @Transactional
    public void determineWinner(Quiz quiz){
        ChallengeQuiz challenge=challengeQuizRepository.findById(quiz.getId()).orElse(null);
        if (challenge==null || Boolean.TRUE.equals(challenge.getWinnerDetermined())){
            return;
        }

        quizAttemptRepository.findFirstByQuizIdAndTypeIdOrderByResultDescSubmittedAtAsc(quiz.getId(), quiz.getType().ordinal()).ifPresent(best->{
            User winner=best.getUser();
            challenge.setWinnerUserId(winner.getUserId());
            notifyWinner(quiz,winner,best.getResult());
            badgeCriteriaService.awardQuizWinnerBadges(winner);

        });

        challenge.setWinnerDetermined(true);
        challengeQuizRepository.save(challenge);
    }

    private void notifyWinner(Quiz quiz,User winner,Integer score){
        Notification notification=Notification.builder().sender(quiz.getCreatedBy()).recipient(winner).description("Congratulations! You won \"" + quiz.getTitle() + "\" with a score of " + score + "%")
                .timeToSend(LocalTime.now()).dateToSend(LocalDate.now()).type("QUIZ_WINNER").build();
        notification=notificationRepository.save(notification);
        userNotificationRepository.save(UserNotification.builder().userId(winner.getUserId()).notificationId(notification.getNotificationId()).build());

    }
}
