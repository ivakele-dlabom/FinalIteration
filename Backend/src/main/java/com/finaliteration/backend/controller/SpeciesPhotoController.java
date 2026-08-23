package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.SpeciesPhotoResponse;
import com.finaliteration.backend.service.SpeciesPhotoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/species-photos")
public class SpeciesPhotoController {

    private final SpeciesPhotoService speciesPhotoService;

    @GetMapping("/by-species/{speciesId}")
    public ResponseEntity<List<SpeciesPhotoResponse>> getPhotosBySpecies(@PathVariable Integer speciesId) {
        return ResponseEntity.ok(speciesPhotoService.getPhotosBySpeciesId(speciesId));
    }

    @GetMapping("/{photoId}/image")
    public ResponseEntity<byte[]> getPhotoImage(@PathVariable Integer photoId) {
        byte[] image = speciesPhotoService.getPhotoImage(photoId);
        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .body(image);
    }
}