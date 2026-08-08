package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.SpeciesPhoto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SpeciesPhotoRepository extends JpaRepository<SpeciesPhoto,Integer> {
}
