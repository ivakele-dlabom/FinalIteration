package com.finaliteration.backend.service;

import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.ChatGroupRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatGroupService {

    private final ChatGroupRepository chatGroupRepository;
    private final UserRepository userRepository;

    public List<ChatGroup> getChatGroupsByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        return chatGroupRepository.findByChatAdmin(user);
    }
}
