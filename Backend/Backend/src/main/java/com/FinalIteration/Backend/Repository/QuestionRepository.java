package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuestionRepository   extends JpaRepository<Question,Integer> {
}
