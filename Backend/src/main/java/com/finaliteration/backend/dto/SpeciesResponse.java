package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.Species;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SpeciesResponse {
    private Integer animalId;
    private String animalName;
    private String commonName;
    private String scientificName;
    private String iucnStatus;
    private String animalType;
    private String generalInfo;
    private String size;
    private String voice;
    private String diet;
    private String habitat;
    private String generalHabits;
    private String breeding;
    private String identifyingFeatures;
    private String similarSpecies;
    private String rangeDesc;
    private String rangeMapURL;
    private List<String> photoURLs;

    public static SpeciesResponse from(Species species) {
        return SpeciesResponse.builder()
                .animalId(species.getAnimalGroup().getAnimalID())
                .animalName(species.getAnimalGroup().getAnName())
                .scientificName(species.getScientificName())
                .commonName(species.getCommonName())
                .iucnStatus(species.getIUCNStatus())
                .animalType(species.getAnimalType())
                .generalInfo(species.getGeneralInfo())
                .size(species.getSize())
                .voice(species.getVoice())
                .diet(species.getDiet())
                .habitat(species.getHabitat())
                .generalHabits(species.getGeneralHabits())
                .breeding(species.getBreeding())
                .identifyingFeatures(species.getIdentifyingFeatures())
                .similarSpecies(species.getSimilarSpecies())
                .rangeDesc(species.getRangeDesc())
                .rangeMapURL("/api/species/" + species.getSpeciesId() + "/range-map")
                .build();
    }
}