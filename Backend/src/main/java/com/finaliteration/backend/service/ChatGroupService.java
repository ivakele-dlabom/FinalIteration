package com.finaliteration.backend.service;

import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.GroupMembership;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.ChatGroupRepository;
import com.finaliteration.backend.repository.GroupMembershipRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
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
}
