package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.BadgeEarned;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BadgeEarnedResponse {

    private Integer badgeId;
    private String badgeName;
    private String badgeDescription;
    private String badgeImgURL;
    private LocalDate dateEarned;

    public static BadgeEarnedResponse from(BadgeEarned badgeEarned) {
        return BadgeEarnedResponse.builder()
                .badgeId(badgeEarned.getBadgeId())
                .badgeName(badgeEarned.getBadge().getBadgeName())
                .badgeDescription(badgeEarned.getBadge().getBadgeDescription())
                .badgeImgURL("/api/badges/" + badgeEarned.getBadgeId() + "/image")
                .dateEarned(badgeEarned.getDateEarned())
                .build();
    }
}