package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.Badge;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BadgeResponse {

    private Integer badgeId;
    private String badgeName;
    private String badgeDescription;
    private String badgeImgURL;

    public static BadgeResponse from(Badge badge) {
        return BadgeResponse.builder()
                .badgeId(badge.getBadgeId())
                .badgeName(badge.getBadgeName())
                .badgeDescription(badge.getBadgeDescription())
                .badgeImgURL("/api/badges/" + badge.getBadgeId() + "/image")
                .build();
    }
}