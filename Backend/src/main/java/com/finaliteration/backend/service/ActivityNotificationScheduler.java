package com.finaliteration.backend.service;

import com.finaliteration.backend.model.*;
import com.finaliteration.backend.repository.ActivityRepository;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Set;

@Component
@RequiredArgsConstructor
public class ActivityNotificationScheduler {
    private final ActivityRepository activityRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final UserRepository userRepository;

    @Scheduled(cron = "0 0 0 * * *")
    public void checkIfActivityStart(){
    LocalDate today = LocalDate.now();
    LocalDateTime startOfDay = today.atStartOfDay();
    LocalDateTime endOfDay = today.atTime(LocalTime.MAX);

    notifyActivityStartingToday();
    }

    private void notifyActivityStartingToday(){
        List<Activity> activitiesForDay = activityRepository.findByActivityDate(LocalDate.now());

        for(Activity activity: activitiesForDay){
            String description = "You have an activity starting today! " + activity.getTitle() +
                    " is starting at " + activity.getActivityTime() + " at " + activity.getLocation() + ".";

            Set<ActivityMember> members = activity.getMembers();

            ActivityMember activityAdmin = getAdmin(members);

            //Broadcast notification for current activity to all members
            assert activityAdmin != null;
            for(ActivityMember member: members){
                broadcastNotification(userRepository.findById(activityAdmin.getUserId()).get(),userRepository.findById(member.getUserId()).get(),description,"ACTIVITY_DAY");
            }
        }

    }

    private ActivityMember getAdmin(Set<ActivityMember> members){
        for(ActivityMember member: members){
            if(member.isAdmin())
                return member;
        }

        return null;
    }

    private void broadcastNotification(User systemSender, User systemRecipient, String description, String type){
        Notification notification = Notification.builder()
                .sender(systemSender)
                .recipient(systemRecipient)
                .description(description)
                .timeToSend(LocalTime.now())
                .dateToSend(LocalDate.now())
                .type(type).build();

        notification = notificationRepository.save(notification);

        UserNotification userNotification = UserNotification.builder()
                .userId(systemRecipient.getUserId())
                .notificationId(notification.getNotificationId())
                .build();
        userNotificationRepository.save(userNotification);
    }

    public void runNotificationCheck()
    {checkIfActivityStart();}
}
