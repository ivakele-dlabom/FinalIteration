package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.Species;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
//For distinct animal types and animalID to group them by
public class AnimalTypeResponse {
    private int animalID;
    private String animalType;

    public static AnimalTypeResponse from(Species species) {
        return AnimalTypeResponse.builder()
                .animalID(species.getAnimalGroup().getAnimalID())
                .animalType(species.getAnimalType())
                .build();
    }
}
