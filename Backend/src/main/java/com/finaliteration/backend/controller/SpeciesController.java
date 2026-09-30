package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.*;
import com.finaliteration.backend.service.SpeciesService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/species")
public class SpeciesController {

    private final SpeciesService speciesService;

    @GetMapping
    public ResponseEntity<List<SpeciesResponse>> getAllSpecies() {
        List<SpeciesResponse> response = speciesService.getAllSpecies();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/by-animal-group/{animalId}")
    public ResponseEntity<List<SpeciesByAnGroupResponse>> getSpeciesByAnimalGroupId(@PathVariable Integer animalId) {
        if(animalId == null) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }

        List<SpeciesByAnGroupResponse> response = speciesService.getSpeciesByAnimalGroupId(animalId);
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

    @GetMapping("/{speciesId}/photos/first")
    public ResponseEntity<byte[]> getFirstSpeciesPhoto(@PathVariable Integer speciesId) {
        byte[] photo = speciesService.getFirstPhoto(speciesId);
        if (photo == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .body(photo);
    }

    @GetMapping("/search-list")
    public ResponseEntity<List<SpeciesSearchResponse>> getSpeciesSearchList()
    {List<SpeciesSearchResponse> response = speciesService.getAllSpeciesSearchNames();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{animalId}/distinct")
    public ResponseEntity<List<String>> getDistinctAnimalTypes(@PathVariable Integer animalId)
    {List<String> types = speciesService.getDistinctAnimalTypes(animalId);
        return ResponseEntity.ok(types);
    }

    //Get all distinct types and their associated animalID
    @GetMapping("/all-distinct-groups")
    public ResponseEntity<List<AnimalTypeResponse>> getAllDistinctAnimalTypes(){
     List<AnimalTypeResponse> types = speciesService.getAllDistinctAnimalTypes();

     return ResponseEntity.ok(types);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SpeciesResponse> createSpecies(@ModelAttribute SpeciesRequest request) throws IOException {
        SpeciesResponse response = speciesService.createSpecies(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping(value = "/{speciesId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SpeciesResponse> updateSpecies(@PathVariable Integer speciesId, @ModelAttribute SpeciesRequest request) throws IOException {
        SpeciesResponse response = speciesService.updatedSpecies(speciesId, request);
        return ResponseEntity.ok(response);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{speciesId}")
    public ResponseEntity<Void> deleteSpecies(@PathVariable Integer speciesId) {
        speciesService.deleteSpecies(speciesId);
        return ResponseEntity.noContent().build();
    }
}
