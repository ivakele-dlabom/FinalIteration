package com.finaliteration.backend.dto;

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
    private int sightingId;
    private String location;
    private MultipartFile pictureURL;
    private LocalDate sightingDate;
}
