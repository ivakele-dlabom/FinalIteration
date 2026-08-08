package com.FinalIteration.Backend.Controller;

import com.FinalIteration.Backend.Model.AnimalGroup;
import com.FinalIteration.Backend.Service.AnimalGroupService;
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

    @GetMapping
    public AnimalGroup getAnimalGroupByID(Integer id)
    {return animalGroupService.findById(id);}

    @GetMapping
    public AnimalGroup getAnimalGroupByName(String name)
    {return animalGroupService.findByName(name);}
}
