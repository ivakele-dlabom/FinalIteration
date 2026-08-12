package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Sighting;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SightingRepository   extends JpaRepository<Sighting,Integer> {
}
