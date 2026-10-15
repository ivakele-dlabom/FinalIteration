package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.QuestionImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuestionImageRepository extends JpaRepository<QuestionImage,Integer> {

}
