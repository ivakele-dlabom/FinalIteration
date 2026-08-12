package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.AnimalGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AnimalGroupRepository extends JpaRepository<AnimalGroup,Integer> {

Optional<AnimalGroup> findByAnName(String name);


}
