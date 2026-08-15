package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Sighting;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SightingRepository extends JpaRepository<Sighting,Integer> {

    List<Sighting> findByListId(int listId);

    List<Sighting> findBySpeciesId(int id);

    Sighting getSightingById(int sightingId);

}
