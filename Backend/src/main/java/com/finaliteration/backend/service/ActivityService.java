package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.ActivityRequest;
import com.finaliteration.backend.dto.ActivityResponse;
import com.finaliteration.backend.exception.ForbiddenActionException;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.Activity;
import com.finaliteration.backend.model.ActivityMember;
import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.Notification;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.model.UserNotification;
import com.finaliteration.backend.repository.ActivityMemberRepository;
import com.finaliteration.backend.repository.ActivityRepository;
import com.finaliteration.backend.repository.ChatGroupRepository;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class ActivityService {

    private final ActivityRepository activityRepository;
    private final ActivityMemberRepository activityMemberRepository;
    private final ChatGroupRepository chatGroupRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<ActivityResponse> getPublicActivities() {
        return activityRepository.findByVisibility("public")
                .stream()
                .map(ActivityResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ActivityResponse> getUpcomingActivitiesForUser(Integer userId) {
        return activityMemberRepository.findByUserId(userId)
                .stream()
                .map(member -> getActivityEntityById(member.getActivityId()))
                .map(ActivityResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public ActivityResponse getActivityById(Integer activityId) {
        return ActivityResponse.from(getActivityEntityById(activityId));
    }

    public ActivityResponse createActivity(ActivityRequest request, User creator) {
        checkIfValidActivity(request);

        Activity activity = new Activity();
        applyActivityRequest(activity, request);

        if (Boolean.TRUE.equals(request.getCreateChatGroup())) {
            ChatGroup chatGroup = ChatGroup.builder()
                    .chatAdmin(creator)
                    .publicStatus(request.getVisibility())
                    .createdDate(LocalDate.now())
                    .groupName(request.getTitle() + " Chat")
                    .build();
            ChatGroup savedChatGroup = chatGroupRepository.save(chatGroup);
            activity.setChatGroup(savedChatGroup);
        }

        Activity savedActivity = activityRepository.save(activity);

        ActivityMember creatorMembership = ActivityMember.builder()
                .userId(creator.getUserId())
                .activityId(savedActivity.getActivityId())
                .isAdmin(true)
                .build();
        activityMemberRepository.save(creatorMembership);

        return ActivityResponse.from(savedActivity);
    }

    public ActivityResponse updateActivity(Integer activityId, ActivityRequest request, User requester) {
        Activity activity = getActivityEntityById(activityId);

        checkIsActivityAdmin(activityId, requester.getUserId());
        checkIfValidActivity(request);

        applyActivityRequest(activity, request);

        Activity savedActivity = activityRepository.save(activity);
        return ActivityResponse.from(savedActivity);
    }

    public void deleteActivity(Integer activityId, User requester) {
        Activity activity = getActivityEntityById(activityId);

        checkIsActivityAdmin(activityId, requester.getUserId());

        List<ActivityMember> members = activityMemberRepository.findByActivityId(activityId);
        activityMemberRepository.deleteAll(members);

        activityRepository.delete(activity);
    }

    public void joinActivity(Integer activityId, User user) {
        Activity activity = getActivityEntityById(activityId);

        if (!"public".equalsIgnoreCase(activity.getVisibility())) {
            throw new ForbiddenActionException("This activity is private and requires an invite to join");
        }

        if (activityMemberRepository.existsByUserIdAndActivityId(user.getUserId(), activityId)) {
            throw new IllegalArgumentException("You have already joined this activity");
        }

        ActivityMember membership = ActivityMember.builder()
                .userId(user.getUserId())
                .activityId(activityId)
                .isAdmin(false)
                .build();
        activityMemberRepository.save(membership);
    }

    public void leaveActivity(Integer activityId, User user) {
        ActivityMember membership = activityMemberRepository.findByUserIdAndActivityId(user.getUserId(), activityId)
                .orElseThrow(() -> new ResourceNotFoundException("You are not a member of this activity"));

        activityMemberRepository.delete(membership);
    }

    public void inviteFriendToActivity(Integer activityId, User inviter, Integer friendUserId) {
        Activity activity = getActivityEntityById(activityId);

        checkIsActivityAdmin(activityId, inviter.getUserId());

        User friend = userRepository.findById(friendUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id " + friendUserId));

        if (activityMemberRepository.existsByUserIdAndActivityId(friendUserId, activityId)) {
            throw new IllegalArgumentException("This user is already a member of the activity");
        }

        Notification notification = Notification.builder()
                .sender(inviter)
                .recipient(friend)
                .activity(activity)
                .description(inviter.getUsername() + " invited you to " + activity.getTitle())
                .timeToSend(LocalTime.now())
                .dateToSend(LocalDate.now())
                .type("ACTIVITY_INVITE")
                .build();
        Notification savedNotification = notificationRepository.save(notification);

        UserNotification userNotification = UserNotification.builder()
                .userId(friend.getUserId())
                .notificationId(savedNotification.getNotificationId())
                .build();
        userNotificationRepository.save(userNotification);
    }

    private Activity getActivityEntityById(Integer activityId) {
        return activityRepository.findById(activityId)
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found with id " + activityId));
    }

    private void checkIsActivityAdmin(Integer activityId, Integer userId) {
        ActivityMember membership = activityMemberRepository.findByUserIdAndActivityId(userId, activityId)
                .orElseThrow(() -> new ForbiddenActionException("You are not a member of this activity"));

        if (!membership.isAdmin()) {
            throw new ForbiddenActionException("Only the activity admin can perform this action");
        }
    }

    private void applyActivityRequest(Activity activity, ActivityRequest request) {
        activity.setTitle(request.getTitle());
        activity.setDescription(request.getDescription());
        activity.setLocation(request.getLocation());
        activity.setActivityDate(request.getActivityDate());
        activity.setActivityTime(request.getActivityTime());
        activity.setVisibility(request.getVisibility());
    }

    private void checkIfValidActivity(ActivityRequest request) {
        if (request.getTitle() == null || request.getTitle().isBlank())
            throw new IllegalArgumentException("Activity title is required");

        if (request.getLocation() == null || request.getLocation().isBlank())
            throw new IllegalArgumentException("Start location is required");

        if (request.getActivityDate() == null)
            throw new IllegalArgumentException("Activity date is required");

        if (request.getActivityTime() == null)
            throw new IllegalArgumentException("Activity time is required");

        if (request.getVisibility() == null ||
                !(request.getVisibility().equalsIgnoreCase("public") || request.getVisibility().equalsIgnoreCase("private"))) {
            throw new IllegalArgumentException("Visibility must be 'public' or 'private'");
        }
    }
}