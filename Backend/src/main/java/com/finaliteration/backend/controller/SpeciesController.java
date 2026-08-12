package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.SpeciesRequest;
import com.finaliteration.backend.dto.SpeciesResponse;
import com.finaliteration.backend.dto.SpeciesSearchRequest;
import com.finaliteration.backend.model.Species;
import com.finaliteration.backend.service.SpeciesService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/species")
public class SpeciesController {

    private final SpeciesService speciesService;

    //Get all species
    @GetMapping
    public ResponseEntity<List<SpeciesResponse>> getAllSpecies() {
        List<SpeciesResponse> response = speciesService.getAllSpecies();
        return ResponseEntity.ok(response);
    }

    //Get all species by animalID
    @GetMapping("/{animalId}")
    public ResponseEntity<List<SpeciesResponse>> getSpeciesByAnimalGroupId(@PathVariable Integer animalId) {
        if(animalId == null) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }

        List<SpeciesResponse> response = speciesService.getSpeciesByAnimalGroupId(animalId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{speciesId}")
    public ResponseEntity<SpeciesResponse> getSpeciesBySpeciesId(@PathVariable Integer speciesId) {
        SpeciesResponse response = speciesService.getSpeciesById(speciesId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{speciesId}/range-map")
    public ResponseEntity<byte[]> getSpeciesRangeMap(@PathVariable Integer speciesId) {
        byte[] rangeMap = speciesService.getRangeMap(speciesId);

        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .body(rangeMap);
    }

    @GetMapping("/species-search")
    public ResponseEntity<List<SpeciesSearchRequest>> getSpeciesSearchList()
    {List<SpeciesSearchRequest> response = speciesService.getAllSpeciesSearchNames();
        return ResponseEntity.ok(response);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SpeciesResponse> createSpecies(@ModelAttribute SpeciesRequest request) throws IOException {
        SpeciesResponse response = speciesService.createSpecies(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping(value = "{speciesId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SpeciesResponse> updateSpecies(@PathVariable Integer speciesId, @ModelAttribute SpeciesRequest request) throws IOException {
        SpeciesResponse response = speciesService.updatedSpecies(speciesId, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{speciesId}")
    public ResponseEntity<Void> deleteSpecies(@PathVariable Integer speciesId) {
        speciesService.deleteSpecies(speciesId);
        return ResponseEntity.noContent().build();
    }
}
