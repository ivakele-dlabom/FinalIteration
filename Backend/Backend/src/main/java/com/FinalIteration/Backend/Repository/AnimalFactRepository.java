package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.AnimalFact;
import com.FinalIteration.Backend.Model.Species;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnimalFactRepository extends JpaRepository<AnimalFact, Integer> {
    List<AnimalFact> findAnimalFactBySpeciesID(Species speciesID);
}
