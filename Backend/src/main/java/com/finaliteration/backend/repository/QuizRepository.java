package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Quiz;
import com.finaliteration.backend.model.QuizId;
import com.finaliteration.backend.model.QuizType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, QuizId> {

    @Query("SELECT q FROM Quiz q WHERE q.type = :type AND q.openingDate <= :now AND q.closingDate >= :now")
    List<Quiz> findOpenQuizzesByType(@Param("type") QuizType type, @Param("now") LocalDateTime now);

    @Query("SELECT q FROM Quiz q WHERE q.id = :id")
    Optional<Quiz> findByQuizId(@Param("id") Integer id);

    @Query("SELECT q FROM Quiz q WHERE q.type = com.finaliteration.backend.model.QuizType.CHALLENGE " +
            "AND q.openingDate BETWEEN :start AND :end")
    List<Quiz> findChallengeQuizzesOpeningBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT q FROM Quiz q WHERE q.closingDate BETWEEN :start AND :end")
    List<Quiz> findQuizzesClosingBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT q FROM Quiz q WHERE q.type = com.finaliteration.backend.model.QuizType.CHALLENGE " +
            "AND q.closingDate <= :now")
    List<Quiz> findClosedChallengeQuizzes(@Param("now") LocalDateTime now);

    @Query("select q FROM Quiz q WHERE q.type = com.finaliteration.backend.model.QuizType.CHALLENGE " + "AND q.closingDate <= :now " + "AND q.id IN (SELECT c.quizId FROM ChallengeQuiz c " + "WHERE c.winnerDetermined IS NULL OR c.winnerDetermined=false)")
    List<Quiz>findClosedChallengeQuizzesAwaitingWinner(@Param("now") LocalDateTime now);
}