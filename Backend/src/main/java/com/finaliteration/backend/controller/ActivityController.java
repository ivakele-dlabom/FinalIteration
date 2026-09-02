package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.ActivityRequest;
import com.finaliteration.backend.dto.ActivityResponse;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.service.ActivityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import com.finaliteration.backend.dto.AcceptInviteRequest;
import com.finaliteration.backend.dto.ActivityInviteResponse;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/activities")
public class ActivityController {

    private final ActivityService activityService;

    @GetMapping
    public ResponseEntity<List<ActivityResponse>> getPublicActivities() {
        return ResponseEntity.ok(activityService.getPublicActivities());
    }

    @GetMapping("/my")
    public ResponseEntity<List<ActivityResponse>> getMyActivities(@AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(activityService.getUpcomingActivitiesForUser(currentUser.getUserId()));
    }

    @GetMapping("/{activityId}")
    public ResponseEntity<ActivityResponse> getActivityById(@PathVariable Integer activityId) {
        return ResponseEntity.ok(activityService.getActivityById(activityId));
    }

    @GetMapping("/{activityId}/members")
    public ResponseEntity<List<java.util.Map<String, Object>>> getActivityMembers(@PathVariable Integer activityId) {
        return ResponseEntity.ok(activityService.getActivityMembers(activityId));
    }

    @PostMapping
    public ResponseEntity<ActivityResponse> createActivity(@RequestBody ActivityRequest request,
                                                           @AuthenticationPrincipal User currentUser) {
        ActivityResponse response = activityService.createActivity(request, currentUser);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{activityId}")
    public ResponseEntity<ActivityResponse> updateActivity(@PathVariable Integer activityId,
                                                           @RequestBody ActivityRequest request,
                                                           @AuthenticationPrincipal User currentUser) {
        ActivityResponse response = activityService.updateActivity(activityId, request, currentUser);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{activityId}")
    public ResponseEntity<Void> deleteActivity(@PathVariable Integer activityId,
                                               @AuthenticationPrincipal User currentUser) {
        activityService.deleteActivity(activityId, currentUser);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{activityId}/join")
    public ResponseEntity<Void> joinActivity(@PathVariable Integer activityId,
                                             @AuthenticationPrincipal User currentUser) {
        activityService.joinActivity(activityId, currentUser);
        return ResponseEntity.ok().build();
    }
    @PostMapping("/{activityId}/invite/{friendUserId}")
    public ResponseEntity<Void> inviteFriend(@PathVariable Integer activityId,
                                             @PathVariable Integer friendUserId,
                                             @AuthenticationPrincipal User currentUser) {
        activityService.inviteFriendToActivity(activityId, currentUser, friendUserId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{activityId}/leave")
    public ResponseEntity<Void> leaveActivity(@PathVariable Integer activityId,
                                              @AuthenticationPrincipal User currentUser) {
        activityService.leaveActivity(activityId, currentUser);
        return ResponseEntity.ok().build();
    }
    @GetMapping("/invites/{notificationId}")
    public ResponseEntity<ActivityInviteResponse> getActivityInvite(@PathVariable Integer notificationId,
                                                                    @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(activityService.getActivityInvite(notificationId, currentUser));
    }

    @PostMapping("/invites/{notificationId}/accept")
    public ResponseEntity<Void> acceptActivityInvite(@PathVariable Integer notificationId,
                                                     @RequestBody AcceptInviteRequest request,
                                                     @AuthenticationPrincipal User currentUser) {
        activityService.acceptActivityInvite(notificationId, request, currentUser);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/invites/{notificationId}/decline")
    public ResponseEntity<Void> declineActivityInvite(@PathVariable Integer notificationId,
                                                      @AuthenticationPrincipal User currentUser) {
        activityService.declineActivityInvite(notificationId, currentUser);
        return ResponseEntity.ok().build();
    }
}