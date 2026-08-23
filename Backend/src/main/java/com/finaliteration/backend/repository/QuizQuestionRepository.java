package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.QuizQuestion;
import com.finaliteration.backend.model.QuizQuestionId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuizQuestionRepository extends JpaRepository<QuizQuestion, QuizQuestionId> {

    List<QuizQuestion> findByQuizId(Integer quizId);
}