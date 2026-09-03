package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Species;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SpeciesRepository extends JpaRepository<Species, Integer> {

    List<Species> findAll();

    Optional<Species> findBySpeciesId(int id);

    @EntityGraph(attributePaths = "speciesphotos")
    List<Species> findByAnimalGroupAnimalID(Integer animalGroupAnimalID);
    boolean existsByScientificNameIgnoreCase(String scientificName);
}
