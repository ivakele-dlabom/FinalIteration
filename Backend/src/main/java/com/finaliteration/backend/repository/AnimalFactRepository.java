package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.AnimalFact;
import com.finaliteration.backend.model.Species;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnimalFactRepository extends JpaRepository<AnimalFact, Integer> {
    List<AnimalFact> findAnimalFactBySpeciesID(Species speciesID);

    @EntityGraph(attributePaths = "speciesID")
    List<AnimalFact> findAll();
}
