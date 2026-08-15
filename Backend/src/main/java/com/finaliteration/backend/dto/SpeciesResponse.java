package com.finaliteration.backend.dto;
import com.finaliteration.backend.model.Species;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SpeciesResponse {

    private Integer speciesId;
    private Integer animalId;
    private String animalGroupName;

    private String scientificName;
    private String commonName;
    private String iucnStatus;
    private String animalType;
    private String generalInfo;
    private String size;
    private String voice;
    private String diet;
    private String habitat;
    private String breeding;
    private String identifyingFeatures;
    private String similarSpecies;
    private String rangeDesc;

    private String rangeMapUrl;

    public static SpeciesResponse from(Species species) {
        return SpeciesResponse.builder()
                .speciesId(species.getSpeciesId())
                .animalId(species.getAnimalGroup() != null
                        ? species.getAnimalGroup().getAnimalID()
                        : null)
                .animalGroupName(species.getAnimalGroup() != null
                        ? species.getAnimalGroup().getAnName()
                        : null)
                .scientificName(species.getScientificName())
                .commonName(species.getCommonName())
                .iucnStatus(species.getIUCNStatus())
                .animalType(species.getAnimalType())
                .generalInfo(species.getGeneralInfo())
                .size(species.getSize())
                .voice(species.getVoice())
                .diet(species.getDiet())
                .habitat(species.getHabitat())
                .breeding(species.getBreeding())
                .identifyingFeatures(species.getIdentifyingFeatures())
                .similarSpecies(species.getSimilarSpecies())
                .rangeDesc(species.getRangeDesc())
                //Call GET /api/species/{speciesId}/range-map from frontend
                .rangeMapUrl("/api/species/" + species.getSpeciesId() + "/range-map")
                .build();
    }
}