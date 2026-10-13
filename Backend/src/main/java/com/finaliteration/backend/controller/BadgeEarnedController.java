package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.BadgeProgressResponse;
import com.finaliteration.backend.model.BadgeEarned;
import com.finaliteration.backend.service.BadgeCriteriaService;
import com.finaliteration.backend.service.BadgeEarnedService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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
        List<Map<String, Object>> response = badges.stream()
                .map(be -> Map.<String, Object>of(
                        "badgeId", be.getBadgeId(),
                        "badgeName", be.getBadge().getBadgeName(),
                        "badgeDescription", be.getBadge().getBadgeDescription(),
                        "dateEarned", be.getDateEarned().toString(),
                        "earnedMessage", be.getBadge().getEarnedMessage()
                ))
                .toList();
        return ResponseEntity.ok(response);
    }
    @GetMapping("/{email}/progress")
    public ResponseEntity<List<BadgeProgressResponse>> getBadgeProgress(@PathVariable String email) {
        badgeCriteriaService.syncSightingBadgesByEmail(email);
        return ResponseEntity.ok(badgeCriteriaService.getClosestBadgeProgress(email, 2));
    }
}
