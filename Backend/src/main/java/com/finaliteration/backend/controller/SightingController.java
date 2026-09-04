package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.SightingRequest;
import com.finaliteration.backend.dto.SightingResponse;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.service.SightingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sighting")
public class SightingController {

    private final SightingService sightingService;

    @GetMapping
    public ResponseEntity<List<SightingResponse>> getAllSightings() {
        List<SightingResponse> sightings = sightingService.getAllSightings();
        return ResponseEntity.ok(sightings);
    }

    @GetMapping("/recent")
    public ResponseEntity<List<SightingResponse>> getRecentSightingsByUserId(@AuthenticationPrincipal User user) {
        List<SightingResponse> response = sightingService.getSightingByUserId(user);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/by-list/{listId}")
    public ResponseEntity<List<SightingResponse>> getSightingsByListID(@PathVariable Integer listId) {
        if(listId == null)
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);

        List<SightingResponse> response = sightingService.getAllSightingsByList(listId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{sightingId}")
    public ResponseEntity<SightingResponse> getSightingsBySightingId(@PathVariable Integer sightingId) {
        SightingResponse response = sightingService.getSightingById(sightingId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{sightingId}/picture")
    public ResponseEntity<byte[]> getImage(@PathVariable Integer sightingId) {
        byte[] picture = sightingService.getPicture(sightingId);

        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_PNG)
                .body(picture);
    }

    @GetMapping("/{listId}/{speciesId}")
    public ResponseEntity<List<SightingResponse>> getSightingsByLifeListAndSpecies(@PathVariable Integer listId, @PathVariable Integer speciesId) {
        List<SightingResponse> response = sightingService.getAllSightingsByListAndSpeciesID(listId,speciesId);
        return ResponseEntity.ok(response);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SightingResponse> createSighting(@ModelAttribute SightingRequest sightingRequest,  @AuthenticationPrincipal User currentUser) throws IOException {

        SightingResponse response = sightingService.createSighting(sightingRequest, currentUser);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @DeleteMapping("/{sightingId}")
    public ResponseEntity<Void> deleteSighting(@PathVariable Integer sightingId) {
        sightingService.deleteSighting(sightingId);
        return ResponseEntity.noContent().build();
    }

    @PutMapping(value = "/{sightingId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SightingResponse> updateSighting(@PathVariable Integer sightingId, @ModelAttribute SightingRequest sightingRequest) throws IOException {
        SightingResponse response = sightingService.updateSighting(sightingId,sightingRequest);
        return ResponseEntity.ok(response);
    }
}
