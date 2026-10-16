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
import com.finaliteration.backend.dto.AcceptInviteRequest;
import com.finaliteration.backend.dto.ActivityInviteResponse;
import com.finaliteration.backend.model.GroupMembership;
import com.finaliteration.backend.model.UserNotification;
import com.finaliteration.backend.repository.GroupMembershipRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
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
    private final GroupMembershipRepository groupMembershipRepository;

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

    @Transactional(readOnly = true)
    public List<java.util.Map<String, Object>> getActivityMembers(Integer activityId) {
        // Ensure the activity exists first
        getActivityEntityById(activityId);

        List<ActivityMember> members = activityMemberRepository.findByActivityId(activityId);

        return members.stream()
                .map(member -> {
                    User user = userRepository.findById(member.getUserId())
                            .orElseThrow(() -> new ResourceNotFoundException("User not found with id " + member.getUserId()));
                    java.util.Map<String, Object> map = new java.util.HashMap<>();
                    map.put("userId", user.getUserId());
                    map.put("username", user.getUsername());
                    map.put("email", user.getEmail());
                    map.put("isAdmin", member.isAdmin());
                    return map;
                })
                .toList();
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

            // The creator must also be a member of the chat group they now admin,
            // otherwise the group never shows up in their chat list.
            if (!groupMembershipRepository.existsByUserIdAndRoomId(creator.getUserId(), savedChatGroup.getRoomId())) {
                GroupMembership creatorGroupMembership = GroupMembership.builder()
                        .userId(creator.getUserId())
                        .roomId(savedChatGroup.getRoomId())
                        .joinedDate(LocalDateTime.now())
                        .memberStatus("active")
                        .build();
                groupMembershipRepository.save(creatorGroupMembership);
            }
        }

        Activity savedActivity = activityRepository.save(activity);

        // Register the creator as the activity's admin member so they can later
        // view and edit the activity.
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

        List<Notification> notifications=notificationRepository.findByActivityActivityId(activityId);
        for (Notification notification:notifications) {
            userNotificationRepository.deleteAll(
                    userNotificationRepository.findByNotificationId(notification.getNotificationId()));
        }
        notificationRepository.deleteAll(notifications);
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

        // If that was the last member, remove the now-empty activity (and its
        // associated notifications) so orphaned activities don't linger.
        if (activityMemberRepository.countByActivityId(activityId) == 0) {
            deleteEmptyActivity(activityId);
        }
    }

    // Removes an activity that has no members left, along with its notifications.
    private void deleteEmptyActivity(Integer activityId) {
        List<Notification> notifications = notificationRepository.findByActivityActivityId(activityId);
        for (Notification notification : notifications) {
            userNotificationRepository.deleteAll(
                    userNotificationRepository.findByNotificationId(notification.getNotificationId()));
        }
        notificationRepository.deleteAll(notifications);

        activityRepository.findById(activityId).ifPresent(activityRepository::delete);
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

        if (request.getTitle().length() > 50)
            throw new IllegalArgumentException("Activity title must be 50 characters or fewer");

        if (request.getLocation() == null || request.getLocation().isBlank())
            throw new IllegalArgumentException("Start location is required");

        if (request.getLocation().length() > 100)
            throw new IllegalArgumentException("Location must be 100 characters or fewer");

        if (request.getDescription() != null && request.getDescription().length() > 1000)
            throw new IllegalArgumentException("Description must be 1000 characters or fewer");

        if (request.getActivityDate() == null)
            throw new IllegalArgumentException("Activity date is required");

        if (request.getActivityTime() == null)
            throw new IllegalArgumentException("Activity time is required");

        LocalDateTime activityDateTime = LocalDateTime.of(request.getActivityDate(), request.getActivityTime());
        if (activityDateTime.isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException("Activity date and time cannot be in the past");
        }

        if (request.getVisibility() == null ||
                !(request.getVisibility().equalsIgnoreCase("public") || request.getVisibility().equalsIgnoreCase("private"))) {
            throw new IllegalArgumentException("Visibility must be 'public' or 'private'");
        }
    }
    @Transactional(readOnly = true)
    public ActivityInviteResponse getActivityInvite(Integer notificationId, User currentUser) {
        Notification notification = getNotificationOwnedByUser(notificationId, currentUser);
        Activity activity = notification.getActivity();

        if (activity == null) {
            throw new ResourceNotFoundException("This notification is not linked to an activity");
        }

        return ActivityInviteResponse.builder()
                .notificationId(notification.getNotificationId())
                .activityId(activity.getActivityId())
                .title(activity.getTitle())
                .description(activity.getDescription())
                .location(activity.getLocation())
                .activityDate(activity.getActivityDate())
                .activityTime(activity.getActivityTime())
                .visibility(activity.getVisibility())
                .roomId(activity.getChatGroup() != null ? activity.getChatGroup().getRoomId() : null)
                .hasChatGroup(activity.getChatGroup() != null)
                .build();
    }

    public void acceptActivityInvite(Integer notificationId, AcceptInviteRequest request, User currentUser) {
        Notification notification = getNotificationOwnedByUser(notificationId, currentUser);
        Activity activity = notification.getActivity();

        if (activity == null) {
            throw new ResourceNotFoundException("This notification is not linked to an activity");
        }

        if (!activityMemberRepository.existsByUserIdAndActivityId(currentUser.getUserId(), activity.getActivityId())) {
            ActivityMember membership = ActivityMember.builder()
                    .userId(currentUser.getUserId())
                    .activityId(activity.getActivityId())
                    .isAdmin(false)
                    .build();
            activityMemberRepository.save(membership);
        }

        if (request.isJoinChatGroup() && activity.getChatGroup() != null) {
            Integer roomId = activity.getChatGroup().getRoomId();
            if (!groupMembershipRepository.existsByUserIdAndRoomId(currentUser.getUserId(), roomId)) {
                GroupMembership groupMembership = GroupMembership.builder()
                        .userId(currentUser.getUserId())
                        .roomId(roomId)
                        .joinedDate(LocalDateTime.now())
                        .memberStatus("active")
                        .build();
                groupMembershipRepository.save(groupMembership);
            }
        }

        deleteNotificationForUser(notification, currentUser);
    }

    public void declineActivityInvite(Integer notificationId, User currentUser) {
        Notification notification = getNotificationOwnedByUser(notificationId, currentUser);
        deleteNotificationForUser(notification, currentUser);
    }

    private Notification getNotificationOwnedByUser(Integer notificationId, User currentUser) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with id " + notificationId));

        if (!"ACTIVITY_INVITE".equals(notification.getType())) {
            throw new ForbiddenActionException("This notification is not an activity invite");
        }

        if (!notification.getRecipient().getUserId().equals(currentUser.getUserId())) {
            throw new ForbiddenActionException("This invite does not belong to you");
        }

        return notification;
    }

    private void deleteNotificationForUser(Notification notification, User currentUser) {
        userNotificationRepository.findByUserIdAndNotificationId(currentUser.getUserId(), notification.getNotificationId())
                .ifPresent(userNotificationRepository::delete);
        notificationRepository.delete(notification);
    }
}