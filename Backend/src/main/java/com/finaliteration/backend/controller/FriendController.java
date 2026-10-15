package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.FriendList;
import com.finaliteration.backend.model.FriendRequest;
import com.finaliteration.backend.model.Notification;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.NotificationRepository;
import com.finaliteration.backend.service.FriendService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/friends")
@RequiredArgsConstructor
public class FriendController {

    private final FriendService friendService;
    private final NotificationRepository notificationRepository;

    @GetMapping("/{email}")
    public ResponseEntity<List<Map<String, Object>>> getFriends(@PathVariable String email) {
        List<FriendList> friends = friendService.getFriends(email);
        List<Map<String, Object>> response = friends.stream()
                .map(f -> Map.<String, Object>of(
                        "userId1", f.getUser1Id(),
                        "userId2", f.getUser2Id()
                ))
                .toList();
        return ResponseEntity.ok(response);
    }

    @PostMapping("/request")
    public ResponseEntity<Map<String, String>> sendFriendRequest(@RequestBody Map<String, String> body) {
        String senderEmail = body.get("senderEmail");
        String receiverEmail = body.get("receiverEmail");
        friendService.sendFriendRequest(senderEmail, receiverEmail);
        return ResponseEntity.ok(Map.of("message", "Friend request sent"));
    }

    @PostMapping("/accept/{requestId}")
    public ResponseEntity<Map<String, String>> acceptFriendRequest(@PathVariable Integer requestId) {
        friendService.acceptFriendRequest(requestId);
        return ResponseEntity.ok(Map.of("message", "Friend request accepted"));
    }

    @PostMapping("/decline/{requestId}")
    public ResponseEntity<Map<String, String>> declineFriendRequest(@PathVariable Integer requestId) {
        friendService.declineFriendRequest(requestId);
        return ResponseEntity.ok(Map.of("message", "Friend request declined"));
    }

    @GetMapping("/requests/pending/{email}")
    public ResponseEntity<List<Map<String, Object>>> getPendingRequests(@PathVariable String email) {
        List<FriendRequest> requests = friendService.getPendingRequests(email);
        List<Map<String, Object>> response = requests.stream()
                .map(req -> Map.<String, Object>of(
                        "requestId", req.getRequestId(),
                        "senderUsername", req.getSender().getUsername(),
                        "senderEmail", req.getSender().getEmail()
                ))
                .toList();
        return ResponseEntity.ok(response);
    }
    @GetMapping("/{email}/users")
    public ResponseEntity<List<Map<String, Object>>> getFriendUsers(@PathVariable String email) {
        List<User> friends = friendService.getFriendUsers(email);
        List<Map<String, Object>> response = friends.stream()
                .map(u -> Map.<String, Object>of(
                        "userId", u.getUserId(),
                        "username", u.getUsername(),
                        "email", u.getEmail()
                ))
                .toList();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/status")
    public ResponseEntity<Map<String, Boolean>> getFriendshipStatus(
            @RequestParam String email1,
            @RequestParam String email2) {
        boolean areFriends = friendService.areFriends(email1, email2);
        return ResponseEntity.ok(Map.of("areFriends", areFriends));
    }
}
