package com.finaliteration.backend.service;

import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.Message;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.ChatGroupRepository;
import com.finaliteration.backend.repository.MessageRepository;
import com.finaliteration.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final ChatGroupRepository chatGroupRepository;

    public List<Map<String, Object>> getMessagesByRoomId(Integer roomId) {
        List<Message> messages = messageRepository.findByChatGroup_RoomIdOrderByMessageDateAscMessageTimeAsc(roomId);

        return messages.stream()
                .map(msg -> {
                    var map = new java.util.HashMap<String, Object>();
                    map.put("messageID", msg.getMessageId());
                    map.put("roomID", msg.getChatGroup().getRoomId());
                    map.put("userID", msg.getUser().getUserId());
                    map.put("username", msg.getUser().getUsername());
                    map.put("messageText", msg.getMessageText());
                    map.put("messageDate", msg.getMessageDate() != null ? msg.getMessageDate().toString() : null);
                    map.put("messageTime", msg.getMessageTime() != null ? msg.getMessageTime().toString() : null);
                    return (Map<String, Object>) map;
                })
                .toList();
    }

    public Message sendMessage(String email, Integer roomId, String messageText) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        ChatGroup chatGroup = chatGroupRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Chat group not found with id: " + roomId));

        Message message = Message.builder()
                .chatGroup(chatGroup)
                .user(user)
                .messageText(messageText)
                .messageDate(java.time.LocalDate.now())
                .messageTime(java.time.LocalTime.now())
                .build();

        return messageRepository.save(message);
    }

    public void deleteMessage(Integer messageId,User currentUser){
        Message message =messageRepository.findById(messageId).orElseThrow(()->new RuntimeException("no message found"));
        if (!message.getUser().getUserId().equals(currentUser.getUserId())){
            throw new RuntimeException("You can only delete you own messages");
        }
        messageRepository.delete(message);
    }
}
