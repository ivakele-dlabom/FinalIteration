package com.finaliteration.backend.dto.response;

import com.finaliteration.backend.model.Sighting;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SightingResponse {
    private Integer sightingID;
    private Integer speciesID;
    private Integer listID;
    private String location;
    private LocalDate sightingDate;
    private String pictureURL;

    public static SightingResponse from(Sighting sighting) {
        return SightingResponse.builder()
                .sightingID(sighting.getSightingId())
                .speciesID(sighting.getSpeciesID().getSpeciesId())
                .listID(sighting.getListID())
                .location(sighting.getLocation())
                .sightingDate(sighting.getSightingDate())
                .pictureURL("/api/species/" + sighting.getSightingId() + "/picture")
                .build();
    }
}
