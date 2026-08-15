package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Species;
import org.antlr.v4.runtime.misc.NotNull;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SpeciesRepository extends JpaRepository<Species, Integer> {

    List<Species> findAll();

    Optional<Species> findBySpeciesId(int id);

    List<Species> findByAnimalGroupAnimalID(Integer animalGroupAnimalID);
}
