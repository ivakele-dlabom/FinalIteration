package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.request.SightingRequest;
import com.finaliteration.backend.dto.response.SightingResponse;
import com.finaliteration.backend.service.SightingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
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

    @GetMapping("/{listId}")
    public ResponseEntity<List<SightingResponse>> getSightingsByListID(@PathVariable Integer listID) {
        if(listID == null)
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);

        List<SightingResponse> response = sightingService.getAllSightingsByList(listID);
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
    public ResponseEntity<SightingResponse> createSighting(@ModelAttribute SightingRequest sightingRequest) throws IOException {
        SightingResponse response = sightingService.createSighting(sightingRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @DeleteMapping("/{speciesId}")
    public ResponseEntity<Void> deleteSighting(@PathVariable Integer speciesId) {
        sightingService.deleteSighting(speciesId);
        return ResponseEntity.noContent().build();
    }
}
