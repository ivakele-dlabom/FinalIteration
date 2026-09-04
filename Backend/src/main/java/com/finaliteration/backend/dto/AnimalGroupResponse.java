package com.finaliteration.backend.dto;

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

    public static AnimalGroupResponse from(AnimalGroup animalGroup) {
        return AnimalGroupResponse.builder()
                .animalID(animalGroup.getAnimalID())
                .anName(animalGroup.getAnName())
                .build();
    }
}
