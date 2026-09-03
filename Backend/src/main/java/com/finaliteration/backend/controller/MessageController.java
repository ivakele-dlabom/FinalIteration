package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.Message;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    @GetMapping("/{roomId}")
    public ResponseEntity<List<Map<String, Object>>> getMessages(@PathVariable Integer roomId) {
        List<Map<String, Object>> messages = messageService.getMessagesByRoomId(roomId);
        return ResponseEntity.ok(messages);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> sendMessage(@RequestBody Map<String, Object> request) {
        String email = (String) request.get("email");
        Integer roomId = (Integer) request.get("roomId");
        String messageText = (String) request.get("messageText");

        if (email == null || roomId == null || messageText == null || messageText.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "email, roomId, and messageText are required"));
        }

        try {
            Message message = messageService.sendMessage(email, roomId, messageText);
            Map<String, Object> response = Map.of(
                    "messageID", message.getMessageId(),
                    "roomID", message.getChatGroup().getRoomId(),
                    "userID", message.getUser().getUserId(),
                    "messageText", message.getMessageText(),
                    "messageDate", message.getMessageDate().toString(),
                    "messageTime", message.getMessageTime().toString()
            );
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    @DeleteMapping("/{messageId}")
    public ResponseEntity<Map<String,String>>deleteMessage(@PathVariable Integer messageId, @AuthenticationPrincipal User currentUser){
        try{
            messageService.deleteMessage(messageId,currentUser);
            return ResponseEntity.ok(Map.of("message","Message deleted"));
        }catch(RuntimeException e){
            return ResponseEntity.badRequest().body(Map.of("error",e.getMessage()));
        }
    }
}
