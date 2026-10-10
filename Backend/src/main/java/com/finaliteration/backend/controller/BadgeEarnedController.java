package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.BadgeEarned;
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

    @GetMapping("/{email}")
    public ResponseEntity<List<Map<String, Object>>> getBadgesEarned(@PathVariable String email) {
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
}
