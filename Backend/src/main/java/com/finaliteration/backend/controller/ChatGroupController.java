package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.GroupInviteResponse;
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

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ChatGroupController {

    private final ChatGroupService chatGroupService;

    @PostMapping(value = "/chat-group", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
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

    @GetMapping("/chat-group/{email}")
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
                    map.put("roomIcon", cg.getGroupIcon());
                    return (Map<String, Object>) map;
                })
                .toList();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/chats/{email}")
    public ResponseEntity<List<Map<String, Object>>> getJoinedChatGroups(@PathVariable String email) {
        List<ChatGroup> chatGroups = chatGroupService.getJoinedChatGroups(email);
        List<Map<String, Object>> response = chatGroups.stream()
                .map(cg -> {
                    var map = new java.util.HashMap<String, Object>();
                    map.put("roomId", cg.getRoomId());
                    map.put("groupName", cg.getGroupName());
                    map.put("publicStatus", cg.getPublicStatus());
                    map.put("groupInfo", cg.getGroupInfo());
                    map.put("descr", cg.getDescr());
                    map.put("chatAdmin", cg.getChatAdmin());
                    map.put("createdDate", cg.getCreatedDate() != null ? cg.getCreatedDate().toString() : null);
                    map.put("hasIcon", cg.getGroupIcon() != null && cg.getGroupIcon().length > 0);
                    return (Map<String, Object>) map;
                })
                .toList();
        return ResponseEntity.ok(response);
    }
    @GetMapping("/chat-groups/discover/{email}")
    public ResponseEntity<List<Map<String, Object>>> getDiscoverablePublicGroups(@PathVariable String email) {
        List<ChatGroup> chatGroups = chatGroupService.getDiscoverablePublicGroups(email);
        List<Map<String, Object>> response = chatGroups.stream()
                .map(cg -> {
                    var map = new java.util.HashMap<String, Object>();
                    map.put("roomId", cg.getRoomId());
                    map.put("groupName", cg.getGroupName());
                    map.put("publicStatus", cg.getPublicStatus());
                    map.put("groupInfo", cg.getGroupInfo());
                    map.put("descr", cg.getDescr());
                    map.put("createdDate", cg.getCreatedDate() != null ? cg.getCreatedDate().toString() : null);
                    map.put("hasIcon", cg.getGroupIcon() != null && cg.getGroupIcon().length > 0);
                    return (Map<String, Object>) map;
                })
                .toList();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/chat-group/{roomId}/info")
    public ResponseEntity<com.finaliteration.backend.dto.PublicGroupInfoResponse> getPublicGroupInfo(@PathVariable Integer roomId) {
        return ResponseEntity.ok(chatGroupService.getPublicGroupInfo(roomId));
    }

//    @GetMapping("/chat-group/{roomId}/icon")
//    public ResponseEntity<byte[]> getGroupIcon(@PathVariable Integer roomId) {
//        byte[] icon = chatGroupService.getGroupIcon(roomId);
//        return ResponseEntity.ok()
//                .contentType(MediaType.IMAGE_PNG)
//                .body(icon);
//    }

    @PostMapping("/chat-group/join")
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

    @DeleteMapping("/chat-group/leave")
    public ResponseEntity<Map<String, String>> leaveGroup(@RequestBody Map<String, Object> request) {
        String email = (String) request.get("email");
        Integer roomId = (Integer) request.get("roomId");

        if (email == null || roomId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "email and roomId are required"));
        }

        try {
            chatGroupService.leaveGroup(email, roomId);
            return ResponseEntity.ok(Map.of("message", "Successfully left the group"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/chat-group/{roomId}/details")
    public ResponseEntity<Map<String, Object>> getGroupDetails(@PathVariable Integer roomId) {
        try {
            ChatGroup cg = chatGroupService.getGroupById(roomId);
            int memberCount = chatGroupService.getMemberCount(roomId);
            var map = new java.util.HashMap<String, Object>();
            map.put("roomId", cg.getRoomId());
            map.put("groupName", cg.getGroupName());
            map.put("publicStatus", cg.getPublicStatus());
            map.put("groupInfo", cg.getGroupInfo());
            map.put("descr", cg.getDescr());
            map.put("memberCount", memberCount);
            map.put("createdDate", cg.getCreatedDate() != null ? cg.getCreatedDate().toString() : null);
            map.put("adminUsername", cg.getChatAdmin() != null ? cg.getChatAdmin().getUsername() : null);
            map.put("adminUserId", cg.getChatAdmin() != null ? cg.getChatAdmin().getUserId() : null);
            map.put("hasIcon", cg.getGroupIcon() != null && cg.getGroupIcon().length > 0);
            return ResponseEntity.ok(map);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping(value = "/chat-group/{roomId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, Object>> updateChatGroup(
            @PathVariable Integer roomId,
            @RequestParam(value = "name", required = false) String name,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "photo", required = false) MultipartFile photo,
            Authentication authentication) {

        User principal = (User) authentication.getPrincipal();
        try {
            ChatGroup updated = chatGroupService.updateChatGroup(principal.getEmail(), roomId, name, description, photo);
            var response = new java.util.HashMap<String, Object>();
            response.put("roomId", updated.getRoomId());
            response.put("groupName", updated.getGroupName());
            response.put("publicStatus", updated.getPublicStatus());
            response.put("groupInfo", updated.getGroupInfo());
            response.put("descr", updated.getDescr());
            response.put("createdDate", updated.getCreatedDate() != null ? updated.getCreatedDate().toString() : null);
            return ResponseEntity.ok(response);
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Could not process the uploaded photo"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/chat-group/{roomId}/icon")
    public ResponseEntity<byte[]> getGroupIcon(@PathVariable Integer roomId) {
        byte[] icon = chatGroupService.getGroupIcon(roomId);
        if (icon == null || icon.length == 0) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .body(icon);
    }

    @GetMapping("/chat-group/{roomId}/invitable-friends/{email}")
    public ResponseEntity<List<Map<String, Object>>> getInvitableFriends(
            @PathVariable Integer roomId,
            @PathVariable String email) {
        List<User> friends = chatGroupService.getInvitableFriends(email, roomId);
        List<Map<String, Object>> response = friends.stream()
                .map(u -> Map.<String, Object>of(
                        "userId", u.getUserId(),
                        "username", u.getUsername(),
                        "email", u.getEmail()
                ))
                .toList();
        return ResponseEntity.ok(response);
    }

    @PostMapping("/chat-group/{roomId}/invite/{friendUserId}")
    public ResponseEntity<Map<String, String>> inviteFriendToGroup(
            @PathVariable Integer roomId,
            @PathVariable Integer friendUserId,
            Authentication authentication) {
        User principal = (User) authentication.getPrincipal();
        try {
            chatGroupService.inviteFriendToGroup(principal.getEmail(), roomId, friendUserId);
            return ResponseEntity.ok(Map.of("message", "Invite sent"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/chat-group/invites/{notificationId}")
    public ResponseEntity<GroupInviteResponse> getGroupInvite(@PathVariable Integer notificationId,
                                                              @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(chatGroupService.getGroupInvite(notificationId, currentUser));
    }

    @PostMapping("/chat-group/invites/{notificationId}/accept")
    public ResponseEntity<Void> acceptGroupInvite(@PathVariable Integer notificationId,
                                                  @AuthenticationPrincipal User currentUser) {
        chatGroupService.acceptGroupInvite(notificationId, currentUser);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/chat-group/invites/{notificationId}/decline")
    public ResponseEntity<Void> declineGroupInvite(@PathVariable Integer notificationId,
                                                   @AuthenticationPrincipal User currentUser) {
        chatGroupService.declineGroupInvite(notificationId, currentUser);
        return ResponseEntity.ok().build();
    }
}