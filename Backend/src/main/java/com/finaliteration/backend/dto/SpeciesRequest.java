package com.finaliteration.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SpeciesRequest {

    private Integer animalId;
    private String scientificName;
    private String commonName;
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
    private MultipartFile rangeMapFile;
    private List<MultipartFile> photos;
}