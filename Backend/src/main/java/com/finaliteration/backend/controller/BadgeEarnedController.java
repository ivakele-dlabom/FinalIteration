package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.BadgeProgressResponse;
import com.finaliteration.backend.model.BadgeEarned;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.service.BadgeCriteriaService;
import com.finaliteration.backend.service.BadgeEarnedService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/badges-earned")
@RequiredArgsConstructor
public class BadgeEarnedController {

    private final BadgeEarnedService badgeEarnedService;
    private final BadgeCriteriaService badgeCriteriaService;
    @GetMapping("/{email}")
    public ResponseEntity<List<Map<String, Object>>> getBadgesEarned(@PathVariable String email) {
        badgeCriteriaService.syncSightingBadgesByEmail(email);
        List<BadgeEarned> badges = badgeEarnedService.getBadgesEarnedByEmail(email);
        return ResponseEntity.ok(badges.stream().map(this::toMap).toList());
    }
    @GetMapping("/unseen")
    public ResponseEntity<List<Map<String, Object>>> getUnseenBadges(@AuthenticationPrincipal User user) {
        badgeCriteriaService.syncSightingBadgesByEmail(user.getEmail());
        List<Map<String, Object>> response = badgeEarnedService.getUnseenBadges(user).stream()
                .sorted(Comparator
                        .comparing((BadgeEarned be) -> be.getBadge().getRequiredCount(),
                                Comparator.nullsLast(Comparator.naturalOrder()))
                        .thenComparing(BadgeEarned::getBadgeId))
                .map(this::toMap)
                .toList();
        return ResponseEntity.ok(response);
    }
    @PostMapping("/{badgeId}/seen")
    public ResponseEntity<Void> markSeen(@PathVariable Integer badgeId, @AuthenticationPrincipal User user) {
        badgeEarnedService.markSeen(user, badgeId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{email}/progress")
    public ResponseEntity<List<BadgeProgressResponse>> getBadgeProgress(@PathVariable String email) {
        badgeCriteriaService.syncSightingBadgesByEmail(email);
        return ResponseEntity.ok(badgeCriteriaService.getClosestBadgeProgress(email, 2));
    }
    private Map<String, Object> toMap(BadgeEarned be) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("badgeId", be.getBadgeId());
        m.put("badgeName", be.getBadge().getBadgeName());
        m.put("badgeDescription", be.getBadge().getBadgeDescription());
        m.put("dateEarned", be.getDateEarned().toString());
        m.put("earnedMessage", be.getBadge().getEarnedMessage());
        m.put("requiredCount", be.getBadge().getRequiredCount());
        m.put("badgeImgURL", "/api/badges/" + be.getBadgeId() + "/image");
        return m;
    }
    @GetMapping("/my-progress")
    public ResponseEntity<List<BadgeProgressResponse>> getMyBadgeProgress(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(badgeCriteriaService.getAllBadgeProgress(user));
    }

}