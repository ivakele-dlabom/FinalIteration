package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.BadgeRequest;
import com.finaliteration.backend.dto.BadgeResponse;
import com.finaliteration.backend.service.BadgeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/badges")
public class BadgeController {

    private final BadgeService badgeService;

    @GetMapping
    public ResponseEntity<List<BadgeResponse>> getAllBadges() {
        List<BadgeResponse> response = badgeService.getAllBadges();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{badgeId}")
    public ResponseEntity<BadgeResponse> getBadgeById(@PathVariable Integer badgeId) {
        BadgeResponse response = badgeService.getBadgeById(badgeId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{badgeId}/image")
    public ResponseEntity<byte[]> getBadgeImage(@PathVariable Integer badgeId) {
        byte[] image = badgeService.getBadgeImage(badgeId);

        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .body(image);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BadgeResponse> createBadge(@ModelAttribute BadgeRequest request) throws IOException {
        BadgeResponse response = badgeService.createBadge(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping(value = "/{badgeId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BadgeResponse> updateBadge(@PathVariable Integer badgeId, @ModelAttribute BadgeRequest request) throws IOException {
        BadgeResponse response = badgeService.updateBadge(badgeId, request);
        return ResponseEntity.ok(response);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{badgeId}")
    public ResponseEntity<Void> deleteBadge(@PathVariable Integer badgeId) {
        badgeService.deleteBadge(badgeId);
        return ResponseEntity.noContent().build();
    }
}