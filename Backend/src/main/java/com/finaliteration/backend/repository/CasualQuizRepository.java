package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.CasualQuiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CasualQuizRepository extends JpaRepository<CasualQuiz, Integer> {
}