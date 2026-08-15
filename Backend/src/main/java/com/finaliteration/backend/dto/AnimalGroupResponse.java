package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.AnimalGroup;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AnimalGroupResponse {
    private Integer id;
    private String anName;
    private String anDescription;

    public static AnimalGroupResponse from(AnimalGroup animalGroup) {
        return AnimalGroupResponse.builder()
                .id(animalGroup.getAnimalID())
                .anName(animalGroup.getAnName())
                .anDescription(animalGroup.getAnDescription())
                .build();
    }
}
