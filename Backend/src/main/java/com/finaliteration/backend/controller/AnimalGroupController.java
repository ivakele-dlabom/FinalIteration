package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.service.AnimalGroupService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/animalGroup")
@CrossOrigin (origins = "http://localhost:3000")
public class AnimalGroupController {

    private final AnimalGroupService animalGroupService;

    public AnimalGroupController(AnimalGroupService animalGroupService) {
        this.animalGroupService = animalGroupService;
    }

    @GetMapping
    public List<AnimalGroup> getAllAnimalGroups()
    {return animalGroupService.getAllAnimalGroups();}

    @GetMapping("/{id}")
    public AnimalGroup getAnimalGroupByID(@PathVariable Integer id)
    {return animalGroupService.findById(id);}

    @GetMapping("/name/{name}")
    public AnimalGroup getAnimalGroupByName(@PathVariable String name)
    {return animalGroupService.findByName(name);}
}
