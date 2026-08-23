package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.SpeciesPhoto;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SpeciesPhotoResponse {
    private Integer photoId;
    private String photoURL;

    public static SpeciesPhotoResponse from(SpeciesPhoto speciesPhoto) {
        return SpeciesPhotoResponse.builder()
                .photoId(speciesPhoto.getId())
                .photoURL("/api/species-photos/" + speciesPhoto.getId() + "/image")
                .build();
    }
}