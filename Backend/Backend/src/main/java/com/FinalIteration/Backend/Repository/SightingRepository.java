package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.Sighting;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SightingRepository   extends JpaRepository<Sighting,Integer> {
}
