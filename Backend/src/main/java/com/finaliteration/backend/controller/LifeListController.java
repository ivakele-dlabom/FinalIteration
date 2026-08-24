package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.LifeListSummaryRequest;
import com.finaliteration.backend.dto.SightingDetailRequest;
import com.finaliteration.backend.dto.SightingRequest;
import com.finaliteration.backend.model.Sighting;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.SightingRepository;
import com.finaliteration.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.datetime.DateFormatter;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/life-list")
public class LifeListController {

    private final SightingRepository sightingRepository;
    private final UserService userService;

    @GetMapping("/getSummary")
    public ResponseEntity<List<LifeListSummaryRequest>> getLifeList(@AuthenticationPrincipal User currentUser) {
        List<LifeListSummaryRequest> list = sightingRepository.getSpeciesSummaryForUser((currentUser).getUserId());
        return ResponseEntity.ok(list);
    }

    @GetMapping("/species/{speciesId}")
    public ResponseEntity<List<SightingDetailRequest>> getDetailedSpeciesObservations(@AuthenticationPrincipal int userId, @PathVariable int speciesId) {
        List<SightingDetailRequest> sightings = getDetailedList(userId, speciesId);

        return ResponseEntity.ok(sightings);
    }

    @GetMapping("{speciesId}")
    private List<SightingDetailRequest> getDetailedList(int userId, @PathVariable int speciesId) {
        List<Sighting> sightings = sightingRepository.getSightingsForUserAndSpecies(userId, speciesId);
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("d MMMM yyyy");

        return sightings.stream().map(sighting -> {
            String sightingDate = sighting.getSightingDate().format(formatter);
            String pictureURL = null;

            if(sighting.getPicture() != null && sighting.getPicture().length > 0) {
                pictureURL = Base64.getEncoder().encodeToString(sighting.getPicture());
            }

            return new SightingDetailRequest(
                    sighting.getId(),
                    sighting.getLocation(),
                    sightingDate,
                    pictureURL
            );
        }).collect(Collectors.toList());
    }
}
