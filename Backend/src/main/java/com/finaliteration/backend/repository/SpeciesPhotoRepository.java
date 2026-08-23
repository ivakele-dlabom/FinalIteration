package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.SpeciesPhoto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SpeciesPhotoRepository extends JpaRepository<SpeciesPhoto, Integer> {

    @Query("SELECT sp FROM SpeciesPhoto sp WHERE sp.speciesID.speciesId = :speciesId")
    List<SpeciesPhoto> findBySpeciesId(@Param("speciesId") Integer speciesId);
}