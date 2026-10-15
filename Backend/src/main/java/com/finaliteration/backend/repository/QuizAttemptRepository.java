package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Integer> {

    List<QuizAttempt> findByUser_UserId(Integer userId);
    Optional<QuizAttempt> findFirstByQuizIdOrderByResultDesc(Integer quizId);

    @Query("SELECT MAX(a.result) FROM QuizAttempt a WHERE a.quizId = :quizId AND a.typeId = :typeId")
    Integer findHighestResult(@Param("quizId") Integer quizId, @Param("typeId") Integer typeId);

    List<QuizAttempt> findByQuizIdAndTypeIdAndResult(Integer quizId, Integer typeId, Integer result);

    Optional<QuizAttempt>findFirstByQuizIdAndTypeIdOrderByResultDescSubmittedAtAsc(Integer quizId,Integer typeId);
    boolean existsByUser_UserIdAndQuizIdAndTypeId(Integer userId,Integer quizId,Integer typeId);
}