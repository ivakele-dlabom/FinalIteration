package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.FunFactResponse;
import com.finaliteration.backend.model.AnimalFact;
import com.finaliteration.backend.service.AnimalFactService;
import com.finaliteration.backend.model.Species;
import com.finaliteration.backend.repository.SpeciesRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/animalfacts")
public class AnimalFactController {

    private final AnimalFactService animalFactService;
    private final SpeciesRepository speciesRepository;

    public AnimalFactController(AnimalFactService animalFactService, SpeciesRepository speciesRepository) {
        this.animalFactService = animalFactService;
        this.speciesRepository = speciesRepository;
    }

    @GetMapping("/random/{speciesId}")
    public ResponseEntity<FunFactResponse> getRandomFact(@PathVariable Integer speciesId) {
        Optional<Species> species = speciesRepository.findBySpeciesId(speciesId);
        if (species.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        try {
            AnimalFact fact = animalFactService.getRandomisedFactById(species.get());
            return ResponseEntity.ok(buildFunFactResponse(fact));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/random")
    public ResponseEntity<FunFactResponse> getRandomFactAny() {
        try {
            AnimalFact fact = animalFactService.getRandomFact();
            return ResponseEntity.ok(buildFunFactResponse(fact));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    private FunFactResponse buildFunFactResponse(AnimalFact fact) {
        Species species = fact.getSpeciesID();
        String photoURL = "/api/species/" + species.getSpeciesId() + "/photos/first";
        return FunFactResponse.builder()
                .speciesId(species.getSpeciesId())
                .speciesName(species.getCommonName())
                .factDescription(fact.getFactDescription())
                .photoURL(photoURL)
                .build();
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
