package com.finaliteration.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BadgeProgressResponse {
    private Integer badgeId;
    private String badgeName;
    private String animalGroupName;
    private long current;
    private int required;
}