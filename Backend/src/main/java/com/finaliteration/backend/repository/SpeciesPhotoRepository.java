package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.SpeciesPhoto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SpeciesPhotoRepository extends JpaRepository<SpeciesPhoto,Integer> {
}
