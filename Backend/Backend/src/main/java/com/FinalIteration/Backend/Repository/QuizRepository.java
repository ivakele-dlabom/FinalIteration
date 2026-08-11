package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.Quiz;
import com.FinalIteration.Backend.Model.QuizType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, Integer> {

    @Query("SELECT q FROM Quiz q WHERE q.type = :type AND q.openingDate <= :now AND q.closingDate >= :now")
    List<Quiz> findOpenQuizzesByType(@Param("type") QuizType type, @Param("now") LocalDateTime now);
}
