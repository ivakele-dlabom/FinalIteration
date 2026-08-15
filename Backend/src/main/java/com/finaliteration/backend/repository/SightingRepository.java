package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Sighting;
import com.finaliteration.backend.model.Species;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SightingRepository extends JpaRepository<Sighting,Integer> {

    @EntityGraph(attributePaths = {"lifeList"})
    List<Sighting> findByListId(int listId);

    @EntityGraph(attributePaths = "species")
   List<Sighting> findBySpeciesId(int speciesId);

    Sighting getSightingById(int sightingId);
}
