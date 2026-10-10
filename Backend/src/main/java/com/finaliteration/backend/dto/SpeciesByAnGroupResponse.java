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
public class SpeciesByAnGroupResponse {
    private int speciesId;
    private String name;
    private String scientificName;
    private String type;
    private boolean hasImage;

    public static SpeciesByAnGroupResponse from(Species species) {
        boolean hasImage = species.getSpeciesphotos() != null
                && !species.getSpeciesphotos().isEmpty()
                && species.getSpeciesphotos().iterator().next() != null
                && species.getSpeciesphotos().iterator().next().getPicture() != null;

        return SpeciesByAnGroupResponse.builder()
                .speciesId(species.getSpeciesId())
                .name(species.getCommonName())
                .scientificName(species.getScientificName())
                .type(species.getAnimalType())
                .hasImage(hasImage)
                .build();
    }
}
