package com.finaliteration.backend.repository;

import com.finaliteration.backend.dto.AnimalTypeResponse;
import com.finaliteration.backend.model.Species;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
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

    List<String> findDistinctAnimalTypeByAnimalGroupAnimalID(Integer animalGroupAnimalID);

    // Distinct animal types (with the animalID they belong to), excluding "N.A.".
    // Grouping by type + animalID yields exactly one row per distinct type since
    @Query("SELECT new com.finaliteration.backend.dto.AnimalTypeResponse(s.animalGroup.animalID, s.animalType) " +
            "FROM Species s " +
            "WHERE s.animalType <> 'N.A.' " +
            "GROUP BY s.animalType, s.animalGroup.animalID " +
            "ORDER BY s.animalType ASC")
    List<AnimalTypeResponse> findDistinctAnimalTypes();

}
