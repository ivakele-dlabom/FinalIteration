package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.Species;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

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
        return SpeciesByAnGroupResponse.builder()
                .speciesId(species.getSpeciesId())
                .name(species.getCommonName())
                .scientificName(species.getScientificName()).
                type(species.getAnimalType()).
                image(species.getSpeciesphotos().iterator().next().getPicture()).build();
    }
}
