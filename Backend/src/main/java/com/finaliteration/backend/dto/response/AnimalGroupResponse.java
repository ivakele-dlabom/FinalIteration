package com.finaliteration.backend.dto.response;

import com.finaliteration.backend.model.AnimalGroup;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnimalGroupResponse {
    private int animalID;
    private String anName;
    private String anDescription;

    public static AnimalGroupResponse from(AnimalGroup animalGroup) {
        return AnimalGroupResponse.builder()
                .animalID(animalGroup.getAnimalID())
                .anName(animalGroup.getAnName())
                .anDescription(animalGroup.getAnDescription())
                .build();
    }
}
