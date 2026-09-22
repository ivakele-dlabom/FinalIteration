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
import java.time.LocalTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Set;

@Component
@RequiredArgsConstructor
public class ActivityNotificationScheduler {
    private final ActivityRepository activityRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final UserRepository userRepository;

    // Runs once a day at midnight to notify members of activities happening today.
    @Scheduled(cron = "0 0 0 * * *")
    public void checkIfActivityStart(){
        notifyActivityStartingToday();
    }

    // Runs every minute to notify members when an activity is one hour away from starting.
    @Scheduled(cron = "0 * * * * *")
    public void checkIfActivityStartingSoon(){
        notifyActivityStartingSoon();
    }

    private void notifyActivityStartingToday(){
        List<Activity> activitiesForDay = activityRepository.findByActivityDate(LocalDate.now());

        for(Activity activity: activitiesForDay){
            String description = "You have an activity starting today! " + activity.getTitle() +
                    " is starting at " + activity.getActivityTime() + " at " + activity.getLocation() + ".";

            notifyActivityMembers(activity, description, "ACTIVITY_DAY");
        }
    }

    private void notifyActivityStartingSoon(){
        List<Activity> activitiesForDay = activityRepository.findByActivityDate(LocalDate.now());

        // The activity is "starting soon" when its start time is one hour from now (to the minute).
        LocalTime oneHourFromNow = LocalTime.now().plusHours(1).truncatedTo(ChronoUnit.MINUTES);

        for(Activity activity: activitiesForDay){
            if(activity.getActivityTime() == null)
                continue;

            LocalTime activityTime = activity.getActivityTime().truncatedTo(ChronoUnit.MINUTES);

            if(activityTime.equals(oneHourFromNow)){
                String description = "Your activity is starting soon! " + activity.getTitle() +
                        " starts in 1 hour at " + activity.getActivityTime() + " at " + activity.getLocation() + ".";

                notifyActivityMembers(activity, description, "ACTIVITY_SOON");
            }
        }
    }

    // Sends a notification about the given activity to every member of it.
    private void notifyActivityMembers(Activity activity, String description, String type){
        Set<ActivityMember> members = activity.getMembers();

        ActivityMember activityAdmin = getAdmin(members);
        if(activityAdmin == null)
            return;

        User sender = userRepository.findById(activityAdmin.getUserId()).orElse(null);
        if(sender == null)
            return;

        for(ActivityMember member: members){
            userRepository.findById(member.getUserId())
                    .ifPresent(recipient -> broadcastNotification(sender, recipient, activity, description, type));
        }
    }

    private ActivityMember getAdmin(Set<ActivityMember> members){
        for(ActivityMember member: members){
            if(member.isAdmin())
                return member;
        }

        return null;
    }

    private void broadcastNotification(User systemSender, User systemRecipient, Activity activity, String description, String type){
        Notification notification = Notification.builder()
                .sender(systemSender)
                .recipient(systemRecipient)
                .activity(activity)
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
