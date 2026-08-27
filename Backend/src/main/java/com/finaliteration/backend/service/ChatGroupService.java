package com.finaliteration.backend.service;

import com.finaliteration.backend.exception.ForbiddenActionException;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.GroupMembership;
import com.finaliteration.backend.model.Notification;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.model.UserNotification;
import com.finaliteration.backend.repository.ChatGroupRepository;
import com.finaliteration.backend.repository.GroupMembershipRepository;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.finaliteration.backend.dto.GroupInviteResponse;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatGroupService {

    private final ChatGroupRepository chatGroupRepository;
    private final GroupMembershipRepository groupMembershipRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;

    public List<ChatGroup> getChatGroupsByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        return chatGroupRepository.findByChatAdmin(user);
    }

    public ChatGroup createChatGroup(String email, String name, String description, String visibility, MultipartFile photo) throws IOException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (!"public".equalsIgnoreCase(visibility) && !"private".equalsIgnoreCase(visibility)) {
            throw new RuntimeException("Visibility must be either 'public' or 'private'");
        }

        byte[] groupIcon = null;
        if (photo != null && !photo.isEmpty()) {
            groupIcon = photo.getBytes();
        }

        ChatGroup chatGroup = ChatGroup.builder()
                .chatAdmin(user)
                .groupName(name)
                .descr(description)
                .publicStatus(visibility.toLowerCase())
                .groupIcon(groupIcon)
                .createdDate(LocalDate.now())
                .build();

        return chatGroupRepository.save(chatGroup);
    }

    public GroupMembership joinGroup(String email, Integer roomId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        ChatGroup chatGroup = chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Chat group not found with id: " + roomId));

        if (!"public".equalsIgnoreCase(chatGroup.getPublicStatus())) {
            throw new RuntimeException("Cannot join a private group without an invitation");
        }

        if (groupMembershipRepository.existsByUserIdAndRoomId(user.getUserId(), roomId)) {
            throw new RuntimeException("User is already a member of this group");
        }

        GroupMembership membership = GroupMembership.builder()
                .userId(user.getUserId())
                .roomId(roomId)
                .joinedDate(LocalDate.now())
                .build();

        return groupMembershipRepository.save(membership);
    }

    public void inviteFriendToGroup(Integer roomId, User inviter, Integer friendUserId) {
        ChatGroup chatGroup = chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Chat group not found with id " + roomId));

        checkIsGroupAdmin(chatGroup, inviter.getUserId());

        User friend = userRepository.findById(friendUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id " + friendUserId));

        if (groupMembershipRepository.existsByUserIdAndRoomId(friendUserId, roomId)) {
            throw new IllegalArgumentException("This user is already a member of the group");
        }

        Notification notification = Notification.builder()
                .sender(inviter)
                .recipient(friend)
                .chatGroup(chatGroup)
                .description(inviter.getUsername() + " invited you to join " + chatGroup.getGroupName())
                .timeToSend(LocalTime.now())
                .dateToSend(LocalDate.now())
                .type("GROUP_INVITE")
                .build();
        Notification savedNotification = notificationRepository.save(notification);

        UserNotification userNotification = UserNotification.builder()
                .userId(friend.getUserId())
                .notificationId(savedNotification.getNotificationId())
                .build();
        userNotificationRepository.save(userNotification);
    }

    public GroupInviteResponse getGroupInvite(Integer notificationId, User currentUser) {
        Notification notification = getNotificationOwnedByUser(notificationId, currentUser);
        ChatGroup chatGroup = notification.getChatGroup();

        if (chatGroup == null) {
            throw new ResourceNotFoundException("This notification is not linked to a chat group");
        }

        return GroupInviteResponse.builder()
                .notificationId(notification.getNotificationId())
                .roomId(chatGroup.getRoomId())
                .groupName(chatGroup.getGroupName())
                .senderUsername(notification.getSender().getUsername())
                .createdDate(chatGroup.getCreatedDate())
                .publicStatus(chatGroup.getPublicStatus())
                .build();
    }

    public void acceptGroupInvite(Integer notificationId, User currentUser) {
        Notification notification = getNotificationOwnedByUser(notificationId, currentUser);
        ChatGroup chatGroup = notification.getChatGroup();

        if (chatGroup == null) {
            throw new ResourceNotFoundException("This notification is not linked to a chat group");
        }

        if (!groupMembershipRepository.existsByUserIdAndRoomId(currentUser.getUserId(), chatGroup.getRoomId())) {
            GroupMembership membership = GroupMembership.builder()
                    .userId(currentUser.getUserId())
                    .roomId(chatGroup.getRoomId())
                    .joinedDate(LocalDate.now())
                    .build();
            groupMembershipRepository.save(membership);
        }

        deleteNotificationForUser(notification, currentUser);
    }

    public void declineGroupInvite(Integer notificationId, User currentUser) {
        Notification notification = getNotificationOwnedByUser(notificationId, currentUser);
        deleteNotificationForUser(notification, currentUser);
    }

    private void checkIsGroupAdmin(ChatGroup chatGroup, Integer userId) {
        if (chatGroup.getChatAdmin() == null || !chatGroup.getChatAdmin().getUserId().equals(userId)) {
            throw new ForbiddenActionException("Only the group admin can perform this action");
        }
    }

    private Notification getNotificationOwnedByUser(Integer notificationId, User currentUser) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with id " + notificationId));

        if (!"GROUP_INVITE".equals(notification.getType())) {
            throw new ForbiddenActionException("This notification is not a group invite");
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