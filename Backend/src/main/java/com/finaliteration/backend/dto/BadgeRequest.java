package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.BadgeCriteriaType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BadgeRequest {

    private String name;
    private String description;
    private MultipartFile photo;
    private BadgeCriteriaType criteriaType;
    private Integer animalGroupId;
    private Integer requiredCount;
    private String earnedMessage;
}