package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.IdentificationGoal;
import com.finaliteration.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IdentificationGoalRepository extends JpaRepository<IdentificationGoal, Integer> {
    List<IdentificationGoal> findByUser_UserId(Integer userId);
}
