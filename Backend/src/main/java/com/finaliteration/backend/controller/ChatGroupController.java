package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.ChatGroup;
import com.finaliteration.backend.model.GroupMembership;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.service.ChatGroupService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.finaliteration.backend.dto.GroupInviteResponse;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat-group")
@RequiredArgsConstructor
public class ChatGroupController {

    private final ChatGroupService chatGroupService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, Object>> createChatGroup(
            @RequestParam("name") String name,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam("visibility") String visibility,
            @RequestParam(value = "photo", required = false) MultipartFile photo,
            Authentication authentication) {

        if (name == null || name.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Group name is required"));
        }
        if (visibility == null || visibility.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Visibility is required"));
        }

        User principal = (User) authentication.getPrincipal();
        String email = principal.getEmail();

        try {
            ChatGroup savedGroup = chatGroupService.createChatGroup(email, name, description, visibility, photo);

            var response = new java.util.HashMap<String, Object>();
            response.put("roomId", savedGroup.getRoomId());
            response.put("groupName", savedGroup.getGroupName());
            response.put("publicStatus", savedGroup.getPublicStatus());
            response.put("groupInfo", savedGroup.getGroupInfo());
            response.put("descr", savedGroup.getDescr());
            response.put("createdDate", savedGroup.getCreatedDate() != null ? savedGroup.getCreatedDate().toString() : null);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Could not process the uploaded photo"));
        }
    }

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

    @PostMapping("/{roomId}/invite/{friendUserId}")
    public ResponseEntity<Void> inviteFriend(@PathVariable Integer roomId,
                                             @PathVariable Integer friendUserId,
                                             @AuthenticationPrincipal User currentUser) {
        chatGroupService.inviteFriendToGroup(roomId, currentUser, friendUserId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/invites/{notificationId}")
    public ResponseEntity<GroupInviteResponse> getGroupInvite(@PathVariable Integer notificationId,
                                                              @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(chatGroupService.getGroupInvite(notificationId, currentUser));
    }

    @PostMapping("/invites/{notificationId}/accept")
    public ResponseEntity<Void> acceptGroupInvite(@PathVariable Integer notificationId,
                                                  @AuthenticationPrincipal User currentUser) {
        chatGroupService.acceptGroupInvite(notificationId, currentUser);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/invites/{notificationId}/decline")
    public ResponseEntity<Void> declineGroupInvite(@PathVariable Integer notificationId,
                                                   @AuthenticationPrincipal User currentUser) {
        chatGroupService.declineGroupInvite(notificationId, currentUser);
        return ResponseEntity.ok().build();
    }
}