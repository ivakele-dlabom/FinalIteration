package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.BadgeEarned;
import com.finaliteration.backend.model.BadgeEarnedId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BadgeEarnedRepository extends JpaRepository<BadgeEarned, BadgeEarnedId> {

    List<BadgeEarned> findByUserId(Integer userId);

    List<BadgeEarned> findByUserIdAndSeenFalse(Integer userId);

    @Modifying
    @Query(value = "INSERT IGNORE INTO BadgeEarned (badgeID, userID, dateEarned, seen) " +
            "VALUES (:badgeId, :userId, :dateEarned, 0)", nativeQuery = true)
    int insertIfAbsent(@Param("badgeId") Integer badgeId,
                       @Param("userId") Integer userId,
                       @Param("dateEarned") LocalDate dateEarned);
}