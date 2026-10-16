package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.UpdateUserRequest;
import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.GroupMembership;
import com.finaliteration.backend.model.LifeList;
import com.finaliteration.backend.model.Notification;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.ActivityMemberRepository;
import com.finaliteration.backend.repository.BadgeEarnedRepository;
import com.finaliteration.backend.repository.ChatGroupRepository;
import com.finaliteration.backend.repository.FriendListRepository;
import com.finaliteration.backend.repository.FriendRequestRepository;
import com.finaliteration.backend.repository.GroupMembershipRepository;
import com.finaliteration.backend.repository.IdentificationGoalRepository;
import com.finaliteration.backend.repository.LifeListRepository;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.QuizAttemptRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import com.finaliteration.backend.repository.UserRepository;
import com.finaliteration.backend.service.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final FriendListRepository friendListRepository;
    private final FriendRequestRepository friendRequestRepository;
    private final BadgeEarnedRepository badgeEarnedRepository;
    private final GroupMembershipRepository groupMembershipRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final ActivityMemberRepository activityMemberRepository;
    private final IdentificationGoalRepository identificationGoalRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final LifeListRepository lifeListRepository;
    private final ChatGroupRepository chatGroupRepository;

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
    }

    public User updateUser(String email, UpdateUserRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (request.getUsername() != null && !request.getUsername().isBlank()) {
            user.setUsername(request.getUsername());
        }
        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            user.setEmail(request.getEmail());
        }
        if (request.getUserBio() != null) {
            user.setUserBio(request.getUserBio());
        }

        return userRepository.save(user);
    }

    public User updateUserWithIcon(String email, String username, String newEmail, String userBio, MultipartFile icon) throws IOException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (username != null && !username.isBlank()) {
            user.setUsername(username);
        }
        if (newEmail != null && !newEmail.isBlank()) {
            user.setEmail(newEmail);
        }
        if (userBio != null) {
            user.setUserBio(userBio);
        }
        if (icon != null && !icon.isEmpty()) {
            user.setUserIcon(icon.getBytes());
        }

        return userRepository.save(user);
    }

    public byte[] getUserIcon(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        return user.getUserIcon();
    }

    public String getUserEmailByUserId(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        return user.getEmail();
    }

    public Map<String, Integer> getProfileStats(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        Integer userId = user.getUserId();

        int friends = friendListRepository.findByUser1IdOrUser2Id(userId, userId).size();
        int badges = badgeEarnedRepository.findByUserId(userId).size();
        int chatRooms = groupMembershipRepository.findByUserId(userId).size();

        return Map.of(
                "friends", friends,
                "badges", badges,
                "chatRooms", chatRooms
        );
    }

    @Transactional
    public void deleteUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        Integer userId = user.getUserId();

        // Remove dependent rows first so the SystemUser row can be deleted without
        // tripping foreign-key constraints. Order matters: clear rows that reference
        // the user (and rows that reference those) before deleting the user itself.

        // 1. Notifications where the user is sender or recipient (+ their UserNotification links).
        List<Notification> userNotifications =
                notificationRepository.findBySender_UserIdOrRecipient_UserId(userId, userId);
        for (Notification notification : userNotifications) {
            userNotificationRepository.deleteAll(
                    userNotificationRepository.findByNotificationId(notification.getNotificationId()));
        }
        // Any remaining UserNotification links that point at this user.
        userNotificationRepository.deleteAll(userNotificationRepository.findByUserId(userId));
        notificationRepository.deleteAll(userNotifications);

        // 2. Activity memberships.
        activityMemberRepository.deleteAll(activityMemberRepository.findByUserId(userId));

        // 3. Chat group memberships.
        groupMembershipRepository.deleteAll(groupMembershipRepository.findByUserId(userId));

        // 4. Friend lists.
        friendListRepository.deleteAll(friendListRepository.findByUser1IdOrUser2Id(userId, userId));

        // 4b. Friend requests the user sent or received.
        friendRequestRepository.deleteAll(
                friendRequestRepository.findBySender_UserIdOrReceiver_UserId(userId, userId));

        // 5. Badges earned.
        badgeEarnedRepository.deleteAll(badgeEarnedRepository.findByUserId(userId));

        // 6. Identification goals.
        identificationGoalRepository.deleteAll(identificationGoalRepository.findByUser_UserId(userId));

        // 7. Quiz attempts.
        quizAttemptRepository.deleteAll(quizAttemptRepository.findByUser_UserId(userId));

        // 8. Life list (sightings cascade from the life list at the DB level).
        LifeList lifeList = lifeListRepository.findByUserID(user);
        if (lifeList != null) {
            lifeListRepository.delete(lifeList);
        }

        // 9. Chat groups this user administers. Reassign to another member if one
        //    exists, otherwise delete the now-ownerless group so it isn't orphaned.
        List<ChatGroup> adminGroups = chatGroupRepository.findByChatAdmin(user);
        for (ChatGroup group : adminGroups) {
            List<GroupMembership> remaining = groupMembershipRepository.findByRoomId(group.getRoomId())
                    .stream()
                    .filter(m -> !m.getUserId().equals(userId))
                    .toList();

            if (remaining.isEmpty()) {
                // No one else in the group: remove the group and its memberships.
                groupMembershipRepository.deleteAll(groupMembershipRepository.findByRoomId(group.getRoomId()));
                chatGroupRepository.delete(group);
            } else {
                // Hand ownership to another member so the group survives.
                User newAdmin = userRepository.findById(remaining.get(0).getUserId()).orElse(null);
                group.setChatAdmin(newAdmin);
                chatGroupRepository.save(group);
            }
        }

        userRepository.delete(user);
    }

    public User getCurrentUser(String token) {
        // Strip "Bearer " prefix if present
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        String email = jwtService.extractUsername(token);
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
    }
}
