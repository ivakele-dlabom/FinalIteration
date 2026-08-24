package com.finaliteration.backend.service;

import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.GroupMembership;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.ChatGroupRepository;
import com.finaliteration.backend.repository.GroupMembershipRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.time.LocalDate;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatGroupService {

    private final ChatGroupRepository chatGroupRepository;
    private final GroupMembershipRepository groupMembershipRepository;
    private final UserRepository userRepository;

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

    @org.springframework.transaction.annotation.Transactional
    public void leaveGroup(String email, Integer roomId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (!groupMembershipRepository.existsByUserIdAndRoomId(user.getUserId(), roomId)) {
            throw new RuntimeException("User is not a member of this group");
        }

        groupMembershipRepository.deleteByUserIdAndRoomId(user.getUserId(), roomId);
    }
}
