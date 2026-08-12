package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.FriendRequest;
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
}
