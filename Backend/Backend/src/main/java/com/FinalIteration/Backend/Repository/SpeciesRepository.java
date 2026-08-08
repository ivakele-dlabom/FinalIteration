package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.Species;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SpeciesRepository extends JpaRepository<Species, Integer> {

    Optional<Species> findByCommonName(String commonName);

    boolean existsByCommonName(String commonName);
}
