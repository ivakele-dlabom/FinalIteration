package com.finaliteration.backend.service;

import com.finaliteration.backend.repository.AnimalFactRepository;
import com.finaliteration.backend.model.AnimalFact;
import com.finaliteration.backend.model.Species;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
@Transactional
public class AnimalFactService {

    final AnimalFactRepository animalFactRepository;

    public AnimalFactService(AnimalFactRepository animalFactRepository) {
        this.animalFactRepository = animalFactRepository;
    }

    public AnimalFact createAnimalFact(AnimalFact animalFact) {
        if (animalFact.getSpeciesID() == null || animalFact.getFactDescription() == null) {
            throw new IllegalArgumentException("AnimalFact must have species ID and description");
        }
        return animalFactRepository.save(animalFact);
    }

    public Optional<AnimalFact> updateAnimalFact(Integer id, AnimalFact animalFact) {
        Optional<AnimalFact> existingAnimalFactOpt = animalFactRepository.findById(id);

        if (existingAnimalFactOpt.isEmpty()) {
            throw new IllegalArgumentException("AnimalFact does not exist with id" + animalFact.getId());
        }

        AnimalFact existingAnimalFact = existingAnimalFactOpt.get();

        if (animalFact.getSpeciesID() != null) {
            existingAnimalFact.setSpeciesID(animalFact.getSpeciesID());
        }

        if (animalFact.getFactDescription() != null) {
            existingAnimalFact.setFactDescription(animalFact.getFactDescription());
        }

        return Optional.of(animalFactRepository.save(existingAnimalFact));
    }

    public void deleteAnimalFact(Integer id) {
        if (!animalFactRepository.existsById(id)) {
           throw new IllegalArgumentException("AnimalFact does not exist with id" + id);
        }

        animalFactRepository.deleteById(id);
    }

    //Pull a random fact for a wanted species
    public AnimalFact getRandomisedFactById(Species speciesId)
    {
        Random rand = new Random();
        List<AnimalFact> factsBySpecies = animalFactRepository.findAnimalFactBySpeciesID(speciesId);

        if (factsBySpecies.isEmpty()) {
            throw new IllegalArgumentException("No facts found for species");
        }

        int randomFact =  rand.nextInt(factsBySpecies.size());

        return factsBySpecies.get(randomFact);
    }

    //Pull a random fact from any species
    public AnimalFact getRandomFact() {
        Random rand = new Random();
        List<AnimalFact> allFacts = animalFactRepository.findAll();

        if (allFacts.isEmpty()) {
            throw new IllegalArgumentException("No facts available in database");
        }

        int randomIndex = rand.nextInt(allFacts.size());
        return allFacts.get(randomIndex);
    }
}
