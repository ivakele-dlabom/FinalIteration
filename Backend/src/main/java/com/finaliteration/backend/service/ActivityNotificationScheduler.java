package com.finaliteration.backend.service;

import com.finaliteration.backend.model.*;
import com.finaliteration.backend.repository.ActivityMemberRepository;
import com.finaliteration.backend.repository.ActivityRepository;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class ActivityNotificationScheduler {
    private final ActivityRepository activityRepository;
    private final ActivityMemberRepository activityMemberRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final UserRepository userRepository;

    // Runs once a day at midnight to notify members of activities happening today.
    @Scheduled(cron = "0 0 0 * * *")
    @Transactional
    public void checkIfActivityStart(){
        notifyActivityStartingToday();
    }

    // Runs every minute to notify members when an activity is one hour away from starting.
    @Scheduled(cron = "0 * * * * *")
    @Transactional
    public void checkIfActivityStartingSoon(){
        notifyActivityStartingSoon();
    }

    @Transactional
    public void notifyActivityStartingToday(){
        List<Activity> activitiesForDay = activityRepository.findByActivityDate(LocalDate.now());
        log.info("[ActivityNotification] Day-of check: {} activities scheduled for {}",
                activitiesForDay.size(), LocalDate.now());

        for(Activity activity: activitiesForDay){
            String description = "You have an activity starting today! " + activity.getTitle() +
                    " is starting at " + activity.getActivityTime() + " at " + activity.getLocation() + ".";

            notifyActivityMembers(activity, description, "ACTIVITY_DAY");
        }
    }

    @Transactional
    public void notifyActivityStartingSoon(){
        List<Activity> activitiesForDay = activityRepository.findByActivityDate(LocalDate.now());

        // The activity is "starting soon" when its start time is one hour from now (to the minute).
        LocalTime oneHourFromNow = LocalTime.now().plusHours(1).truncatedTo(ChronoUnit.MINUTES);

        for(Activity activity: activitiesForDay){
            if(activity.getActivityTime() == null)
                continue;

            LocalTime activityTime = activity.getActivityTime().truncatedTo(ChronoUnit.MINUTES);

            if(activityTime.equals(oneHourFromNow)){
                log.info("[ActivityNotification] Activity '{}' (id {}) starts in 1 hour, notifying members",
                        activity.getTitle(), activity.getActivityId());

                String description = "Your activity is starting soon! " + activity.getTitle() +
                        " starts in 1 hour at " + activity.getActivityTime() + " at " + activity.getLocation() + ".";

                notifyActivityMembers(activity, description, "ACTIVITY_SOON");
            }
        }
    }

    // Sends a notification about the given activity to every member of it.
    private void notifyActivityMembers(Activity activity, String description, String type){
        // Fetch members directly rather than via the lazy activity.getMembers() collection,
        // which is not initialised inside the scheduler's transaction.
        List<ActivityMember> members = activityMemberRepository.findByActivityId(activity.getActivityId());

        if(members.isEmpty()){
            log.warn("[ActivityNotification] Activity '{}' (id {}) has no members; nothing to notify",
                    activity.getTitle(), activity.getActivityId());
            return;
        }

        ActivityMember activityAdmin = getAdmin(members);
        if(activityAdmin == null){
            log.warn("[ActivityNotification] Activity '{}' (id {}) has no admin; skipping",
                    activity.getTitle(), activity.getActivityId());
            return;
        }

        User sender = userRepository.findById(activityAdmin.getUserId()).orElse(null);
        if(sender == null){
            log.warn("[ActivityNotification] Admin user {} for activity id {} not found; skipping",
                    activityAdmin.getUserId(), activity.getActivityId());
            return;
        }

        int sent = 0;
        for(ActivityMember member: members){
            User recipient = userRepository.findById(member.getUserId()).orElse(null);
            if(recipient == null){
                log.warn("[ActivityNotification] Member user {} not found; skipping", member.getUserId());
                continue;
            }
            broadcastNotification(sender, recipient, activity, description, type);
            sent++;
        }

        log.info("[ActivityNotification] Wrote {} '{}' notification(s) for activity '{}' (id {})",
                sent, type, activity.getTitle(), activity.getActivityId());
    }

    private ActivityMember getAdmin(List<ActivityMember> members){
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

    // Triggers both checks on demand (used by the test endpoint).
    public void runNotificationCheck(){
        notifyActivityStartingToday();
        notifyActivityStartingSoon();
    }
}
