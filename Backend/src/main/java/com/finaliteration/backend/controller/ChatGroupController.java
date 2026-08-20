package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.ChatGroup;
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
}
