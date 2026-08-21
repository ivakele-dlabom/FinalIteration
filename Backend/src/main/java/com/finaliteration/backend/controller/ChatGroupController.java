package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.GroupMembership;
import com.finaliteration.backend.service.ChatGroupService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat-group")
@RequiredArgsConstructor
public class ChatGroupController {

    private final ChatGroupService chatGroupService;

    @GetMapping("/{email}")
    public ResponseEntity<List<Map<String, Object>>> getChatGroups(@PathVariable String email) {
        List<ChatGroup> chatGroups = chatGroupService.getChatGroupsByEmail(email);
        List<Map<String, Object>> response = chatGroups.stream()
                .map(cg -> {
                    var map = new java.util.HashMap<String, Object>();
                    map.put("roomId", cg.getRoomId());
                    map.put("groupName", cg.getGroupName());
                    map.put("publicStatus", cg.getPublicStatus());
                    map.put("groupInfo", cg.getGroupInfo());
                    map.put("descr", cg.getDescr());
                    map.put("createdDate", cg.getCreatedDate() != null ? cg.getCreatedDate().toString() : null);
                    return (Map<String, Object>) map;
                })
                .toList();
        return ResponseEntity.ok(response);
    }

    @PostMapping("/join")
    public ResponseEntity<Map<String, Object>> joinGroup(@RequestBody Map<String, Object> request) {
        String email = (String) request.get("email");
        Integer roomId = (Integer) request.get("roomId");

        if (email == null || roomId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "email and roomId are required"));
        }

        try {
            GroupMembership membership = chatGroupService.joinGroup(email, roomId);
            Map<String, Object> response = Map.of(
                    "message", "Successfully joined the group",
                    "userId", membership.getUserId(),
                    "roomId", membership.getRoomId(),
                    "joinedDate", membership.getJoinedDate().toString()
            );
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
