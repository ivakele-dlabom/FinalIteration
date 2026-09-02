package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.Species;
import com.finaliteration.backend.model.SpeciesPhoto;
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
    private byte[] image;

    public static SpeciesByAnGroupResponse from(Species species) {
        byte[] photo = null;
        if (species.getSpeciesphotos() != null && !species.getSpeciesphotos().isEmpty()) {
            SpeciesPhoto firstPhoto = species.getSpeciesphotos().iterator().next();
            if (firstPhoto != null) {
                photo = firstPhoto.getPicture();
            }
        }

        return SpeciesByAnGroupResponse.builder()
                .speciesId(species.getSpeciesId())
                .name(species.getCommonName())
                .scientificName(species.getScientificName())
                .type(species.getAnimalType())
                .image(photo)
                .build();
    }
}
