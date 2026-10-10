package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.Badge;
import com.finaliteration.backend.model.BadgeCriteriaType;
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
    private BadgeCriteriaType criteriaType;
    private Integer animalGroupId;
    private String animalGroupName;
    private Integer requiredCount;
    private String earnedMessage;

    public static BadgeResponse from(Badge badge) {
        return BadgeResponse.builder()
                .badgeId(badge.getBadgeId())
                .badgeName(badge.getBadgeName())
                .badgeDescription(badge.getBadgeDescription())
                .badgeImgURL("/api/badges/" + badge.getBadgeId() + "/image")
                .criteriaType(badge.getCriteriaType())
                .animalGroupId(badge.getAnimalGroup() != null ? badge.getAnimalGroup().getAnimalID() : null)
                .animalGroupName(badge.getAnimalGroup() != null ? badge.getAnimalGroup().getAnName() : null)
                .requiredCount(badge.getRequiredCount()).earnedMessage(badge.getEarnedMessage())
                .build();
    }
}