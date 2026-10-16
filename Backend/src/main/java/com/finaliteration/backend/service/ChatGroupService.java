package com.finaliteration.backend.service;

import com.finaliteration.backend.dto.GroupInviteResponse;
import com.finaliteration.backend.dto.PublicGroupInfoResponse;
import com.finaliteration.backend.exception.ForbiddenActionException;
import com.finaliteration.backend.exception.ResourceNotFoundException;
import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.FriendList;
import com.finaliteration.backend.model.GroupMembership;
import com.finaliteration.backend.model.Notification;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.model.UserNotification;
import com.finaliteration.backend.model.Activity;
import com.finaliteration.backend.repository.ActivityRepository;
import com.finaliteration.backend.repository.ChatGroupRepository;
import com.finaliteration.backend.repository.FriendListRepository;
import com.finaliteration.backend.repository.GroupMembershipRepository;
import com.finaliteration.backend.repository.MessageRepository;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.repository.UserNotificationRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.io.IOException;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatGroupService {

    private static final int MAX_GROUP_NAME_LENGTH=50;
    private static final int MAX_GROUP_DESCRIPTION_LENGTH=1000;
    private static final long MAX_PHOTO_SIZE_BYTES=10L*1024*1024;

    private final ChatGroupRepository chatGroupRepository;
    private final GroupMembershipRepository groupMembershipRepository;
    private final UserRepository userRepository;
    private final FriendListRepository friendListRepository;
    private final NotificationRepository notificationRepository;
    private final UserNotificationRepository userNotificationRepository;
    private final MessageRepository messageRepository;
    private final ActivityRepository activityRepository;

    public List<ChatGroup> getChatGroupsByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        return chatGroupRepository.findByChatAdmin(user);
    }

    @org.springframework.transaction.annotation.Transactional
    public ChatGroup createChatGroup(String email, String name, String description, String visibility, MultipartFile photo) throws IOException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (name==null || name.isBlank()){
            throw new RuntimeException("Group name is required");
        }

        String trimmedName=name.trim();
        if (trimmedName.length()>MAX_GROUP_NAME_LENGTH){
            throw new RuntimeException("Group name exceeds the limit of " + MAX_GROUP_NAME_LENGTH);
        }

        if (description==null || description.isBlank()){
            throw new RuntimeException("Description is required");
        }

        String trimmedDesc=name.trim();
        if (trimmedDesc.length()>MAX_GROUP_DESCRIPTION_LENGTH){
            throw new RuntimeException("Group description exceeds the limit of " + MAX_GROUP_NAME_LENGTH);
        }
        if (!"public".equalsIgnoreCase(visibility) && !"private".equalsIgnoreCase(visibility)) {
            throw new RuntimeException("Visibility must be either 'public' or 'private'");
        }

        if (photo==null|| photo.isEmpty()){
            throw new RuntimeException("Group photo is required");
        }

        if (photo.getSize()>MAX_PHOTO_SIZE_BYTES){
            throw new RuntimeException("Photo exceeds limid of 10MB");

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

        ChatGroup savedGroup = chatGroupRepository.save(chatGroup);

        GroupMembership adminMembership = GroupMembership.builder()
                .userId(user.getUserId())
                .roomId(savedGroup.getRoomId())
                .joinedDate(LocalDate.now().atStartOfDay())
                .memberStatus("active")
                .build();
        groupMembershipRepository.save(adminMembership);

        return savedGroup;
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
                .joinedDate(LocalDate.now().atStartOfDay())
                .memberStatus("active")
                .build();

        return groupMembershipRepository.save(membership);
    }

    public List<ChatGroup> getJoinedChatGroups(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        List<GroupMembership> memberships = groupMembershipRepository.findByUserId(user.getUserId());

        List<Integer> roomIds = memberships.stream()
                .map(GroupMembership::getRoomId)
                .toList();

        if (roomIds.isEmpty()) {
            return List.of();
        }

        return chatGroupRepository.findAllById(roomIds);
    }
    public List<ChatGroup> getDiscoverablePublicGroups(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        List<GroupMembership> memberships = groupMembershipRepository.findByUserId(user.getUserId());
        List<Integer> joinedRoomIds = memberships.stream()
                .map(GroupMembership::getRoomId)
                .toList();

        return chatGroupRepository.findByPublicStatus("public").stream()
                .filter(group -> !joinedRoomIds.contains(group.getRoomId()))
                .toList();
    }

    public PublicGroupInfoResponse getPublicGroupInfo(Integer roomId) {
        ChatGroup chatGroup = chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Chat group not found with id: " + roomId));

        long memberCount = groupMembershipRepository.countByRoomId(roomId);
        long messageCount = messageRepository.countByChatGroup_RoomId(roomId);

        // Average messages per day since the group was created (at least 1 day to avoid divide-by-zero).
        long daysActive = 1;
        if (chatGroup.getCreatedDate() != null) {
            daysActive = Math.max(1, ChronoUnit.DAYS.between(chatGroup.getCreatedDate(), LocalDate.now()) + 1);
        }
        long messagesPerDay = messageCount / daysActive;

        String adminName = "Unknown";
        if (chatGroup.getChatAdmin() != null) {
            adminName = chatGroup.getChatAdmin().getUsername();
        }

        String iconUrl = null;
        if (chatGroup.getGroupIcon() != null && chatGroup.getGroupIcon().length > 0) {
            iconUrl = "/api/chat-group/" + roomId + "/icon";
        }

        return PublicGroupInfoResponse.builder()
                .roomId(chatGroup.getRoomId())
                .groupName(chatGroup.getGroupName())
                .publicStatus(chatGroup.getPublicStatus())
                .adminName(adminName)
                .descr(chatGroup.getDescr())
                .memberCount(memberCount)
                .messagesPerDay(messagesPerDay)
                .createdDate(chatGroup.getCreatedDate() != null ? chatGroup.getCreatedDate().toString() : null)
                .iconUrl(iconUrl)
                .build();
    }

//    public byte[] getGroupIcon(Integer roomId) {
//        ChatGroup chatGroup = chatGroupRepository.findById(roomId)
//                .orElseThrow(() -> new ResourceNotFoundException("Chat group not found with id: " + roomId));
//
//        if (chatGroup.getGroupIcon() == null || chatGroup.getGroupIcon().length == 0) {
//            throw new ResourceNotFoundException("Group icon is empty");
//        }
//
//        return chatGroup.getGroupIcon();
//    }

    @org.springframework.transaction.annotation.Transactional
    public void leaveGroup(String email, Integer roomId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (!groupMembershipRepository.existsByUserIdAndRoomId(user.getUserId(), roomId)) {
            throw new RuntimeException("User is not a member of this group");
        }

        groupMembershipRepository.deleteByUserIdAndRoomId(user.getUserId(), roomId);

        // If that was the last member, remove the now-empty chat group so it
        // isn't left orphaned.
        if (groupMembershipRepository.countByRoomId(roomId) == 0) {
            deleteEmptyGroup(roomId);
        }
    }

    // Removes a chat group that has no members left, cleaning up its messages,
    // room-linked notifications, and detaching any activities that referenced it.
    private void deleteEmptyGroup(Integer roomId) {
        ChatGroup chatGroup = chatGroupRepository.findById(roomId).orElse(null);
        if (chatGroup == null) {
            return;
        }

        // Detach activities that point at this room so the Activity FK doesn't block deletion.
        List<Activity> linkedActivities = activityRepository.findByChatGroup_RoomId(roomId);
        for (Activity activity : linkedActivities) {
            activity.setChatGroup(null);
            activityRepository.save(activity);
        }

        // Remove messages belonging to the group.
        messageRepository.deleteAll(
                messageRepository.findByChatGroup_RoomIdOrderByMessageDateAscMessageTimeAsc(roomId));

        // Remove notifications tied to this room (and their user links).
        List<Notification> roomNotifications = notificationRepository.findByChatGroup_RoomId(roomId);
        for (Notification notification : roomNotifications) {
            userNotificationRepository.deleteAll(
                    userNotificationRepository.findByNotificationId(notification.getNotificationId()));
        }
        notificationRepository.deleteAll(roomNotifications);

        chatGroupRepository.delete(chatGroup);
    }

    public ChatGroup getGroupById(Integer roomId) {
        return chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Chat group not found with id: " + roomId));
    }

    public int getMemberCount(Integer roomId) {
        return groupMembershipRepository.findByRoomId(roomId).size();
    }

    @org.springframework.transaction.annotation.Transactional
    public ChatGroup updateChatGroup(String email, Integer roomId, String name, String description, MultipartFile photo) throws IOException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        ChatGroup chatGroup = chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Chat group not found with id: " + roomId));

        // Only the group admin may edit the group
        if (chatGroup.getChatAdmin() == null
                || !chatGroup.getChatAdmin().getUserId().equals(user.getUserId())) {
            throw new ForbiddenActionException("Only the group admin can edit this group");
        }

        if (name != null && !name.isBlank()) {
            String trimmedName = name.trim();
            if (trimmedName.length() > MAX_GROUP_NAME_LENGTH) {
                throw new RuntimeException("Group name exceeds the limit of " + MAX_GROUP_NAME_LENGTH);
            }
            chatGroup.setGroupName(trimmedName);
        }

        if (description != null) {
            if (description.length() > MAX_GROUP_DESCRIPTION_LENGTH) {
                throw new RuntimeException("Group description exceeds the limit of " + MAX_GROUP_DESCRIPTION_LENGTH);
            }
            chatGroup.setDescr(description);
        }

        if (photo != null && !photo.isEmpty()) {
            if (photo.getSize() > MAX_PHOTO_SIZE_BYTES) {
                throw new RuntimeException("Photo exceeds limit of 10MB");
            }
            chatGroup.setGroupIcon(photo.getBytes());
        }

        return chatGroupRepository.save(chatGroup);
    }

    public byte[] getGroupIcon(Integer roomId) {
        ChatGroup chatGroup = chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Chat group not found with id: " + roomId));
        return chatGroup.getGroupIcon();
    }

    public List<User> getInvitableFriends(String email, Integer roomId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Chat group not found with id: " + roomId));

        List<FriendList> friendships = friendListRepository.findByUser1IdOrUser2Id(user.getUserId(), user.getUserId());

        return friendships.stream()
                .map(f -> f.getUser1Id().equals(user.getUserId()) ? f.getUser2Id() : f.getUser1Id())
                .distinct()
                // keep only friends that are not already members of the group
                .filter(friendId -> !groupMembershipRepository.existsByUserIdAndRoomId(friendId, roomId))
                .map(friendId -> userRepository.findById(friendId)
                        .orElseThrow(() -> new RuntimeException("Friend user not found with id: " + friendId)))
                .toList();
    }

    public void inviteFriendToGroup(String inviterEmail, Integer roomId, Integer friendUserId) {
        User inviter = userRepository.findByEmail(inviterEmail)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + inviterEmail));

        ChatGroup chatGroup = chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Chat group not found with id: " + roomId));

        User friend = userRepository.findById(friendUserId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + friendUserId));

        if (groupMembershipRepository.existsByUserIdAndRoomId(friendUserId, roomId)) {
            throw new RuntimeException("This user is already a member of the group");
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

        Notification saved = notificationRepository.save(notification);

        UserNotification userNotification = UserNotification.builder()
                .userId(friend.getUserId())
                .notificationId(saved.getNotificationId())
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
                    .joinedDate(LocalDate.now().atStartOfDay())
                    .memberStatus("active")
                    .build();
            groupMembershipRepository.save(membership);
        }

        deleteNotificationForUser(notification, currentUser);
    }

    public void declineGroupInvite(Integer notificationId, User currentUser) {
        Notification notification = getNotificationOwnedByUser(notificationId, currentUser);
        deleteNotificationForUser(notification, currentUser);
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