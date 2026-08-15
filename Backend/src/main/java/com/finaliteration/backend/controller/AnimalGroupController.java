package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.request.AnimalGroupRequest;
import com.finaliteration.backend.dto.response.AnimalGroupResponse;
import com.finaliteration.backend.service.AnimalGroupService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/animal-group")
@RequiredArgsConstructor
public class AnimalGroupController {

    private final AnimalGroupService animalGroupService;

    @GetMapping
    public ResponseEntity<List<AnimalGroupResponse>> getAllAnimalGroups()
    {List<AnimalGroupResponse> response = animalGroupService.getAllAnimalGroups();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{animalId}")
    public ResponseEntity<AnimalGroupResponse> getAnimalGroupById(@PathVariable Integer animalId)
    {AnimalGroupResponse response = animalGroupService.getAnimalGroupById(animalId);
    return ResponseEntity.ok(response);}

    @PostMapping
    public ResponseEntity<AnimalGroupResponse> createAnimalGroup(@RequestBody AnimalGroupRequest animalGroupRequest)
    {AnimalGroupResponse animalGroupResponse = animalGroupService.createAnimalGroup(animalGroupRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(animalGroupResponse);}

    @PutMapping("/{animalId}")
    public ResponseEntity<AnimalGroupResponse> updateAnimalGroup(@PathVariable Integer animalId, @RequestBody AnimalGroupRequest animalGroupRequest)
    {AnimalGroupResponse animalGroupResponse = animalGroupService.updateAnimalGroup(animalId, animalGroupRequest);
    return ResponseEntity.ok(animalGroupResponse);}
}
