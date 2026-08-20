package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.BadgeEarned;
import com.finaliteration.backend.model.BadgeEarnedId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BadgeEarnedRepository extends JpaRepository<BadgeEarned, BadgeEarnedId> {

    List<BadgeEarned> findByUserId(Integer userId);
}
