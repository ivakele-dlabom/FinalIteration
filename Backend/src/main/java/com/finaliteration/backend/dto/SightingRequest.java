package com.finaliteration.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SightingRequest {
    private int speciesId;
    private String location;
    private MultipartFile pictureURL;
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate sightingDate;
}
