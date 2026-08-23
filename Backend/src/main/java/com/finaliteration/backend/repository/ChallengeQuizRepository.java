package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.ChallengeQuiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChallengeQuizRepository extends JpaRepository<ChallengeQuiz, Integer> {
}