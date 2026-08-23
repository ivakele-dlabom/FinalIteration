package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.model.Sighting;
import com.finaliteration.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SightingRepository extends JpaRepository<Sighting,Integer> {

    List<Sighting> findByListId(int listId);

    List<Sighting> findBySpeciesId(int id);

    Sighting getSightingById(int sightingId);

    @Query("SELECT COUNT(s) FROM Sighting s " +
            "WHERE s.listId.userID = :user AND s.speciesId.animalGroup = :animalGroup")
    long countByUserAndAnimalGroup(@Param("user") User user, @Param("animalGroup") AnimalGroup animalGroup);

}
