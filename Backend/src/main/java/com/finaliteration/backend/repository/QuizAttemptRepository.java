package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Integer> {

    List<QuizAttempt> findByUser_UserId(Integer userId);
    Optional<QuizAttempt> findFirstByQuizIdOrderByResultDesc(Integer quizId);
}