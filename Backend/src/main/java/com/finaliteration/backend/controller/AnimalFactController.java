package com.finaliteration.backend.controller;

import com.finaliteration.backend.model.AnimalFact;
import com.finaliteration.backend.service.AnimalFactService;
import com.finaliteration.backend.model.Species;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/animalfacts")
@CrossOrigin (origins = "http://localhost:3000") //React connection
public class AnimalFactController {

    private final AnimalFactService animalFactService;

    public AnimalFactController(AnimalFactService animalFactService) {
        this.animalFactService = animalFactService;
    }

    @GetMapping("{speciesId}")
    public AnimalFact getRandomFact(Species speciesID) {
        return animalFactService.getRandomisedFactById(speciesID);
    }

    //Create Fact
    @PostMapping
    public ResponseEntity<AnimalFact> createAnimalFact(@RequestBody AnimalFact animalFact) {
        return ResponseEntity.ok(animalFactService.createAnimalFact(animalFact));
    }

    //Update Fact
    @PutMapping("/{id}")
    public ResponseEntity<AnimalFact> updateAnimalFact(@PathVariable Integer id, @RequestBody AnimalFact updatedAnimalFact) {
        Optional<AnimalFact> animalFact = animalFactService.updateAnimalFact(id, updatedAnimalFact);

        return animalFact.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    //Delete Fact
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAnimalFact(@PathVariable Integer id) {
         animalFactService.deleteAnimalFact(id);
         return ResponseEntity.ok().build();
    }
}
