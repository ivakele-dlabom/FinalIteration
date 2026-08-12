package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuestionRepository   extends JpaRepository<Question,Integer> {
}
