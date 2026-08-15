package com.finaliteration.backend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SightingRequest {
    private Integer sightingID;
    private Integer speciesID;
    private Integer listID;
    private String location;
    private LocalDate sightingDate;
    private MultipartFile pictureURL;
}
