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
public class SpeciesSearchResponse {
    private int speciesId;
    private String name;
    private String scientificName;
    private String animalType;

    public static SpeciesSearchResponse from(Species species)
    {return SpeciesSearchResponse.builder()
            .speciesId(species.getSpeciesId())
            .name(species.getCommonName())
            .scientificName(species.getScientificName())
            .animalType(species.getAnimalType()).build();}
}
