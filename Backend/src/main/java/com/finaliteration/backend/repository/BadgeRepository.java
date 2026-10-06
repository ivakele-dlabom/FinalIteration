package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Badge;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BadgeRepository extends JpaRepository<Badge, Integer> {

    boolean existsByBadgeName(String badgeName);
    Optional<Badge> findByBadgeName(String badgeName);
}