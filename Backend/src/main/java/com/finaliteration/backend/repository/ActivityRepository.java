package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Activity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ActivityRepository extends JpaRepository<Activity, Integer> {

    List<Activity> findByVisibility(String visibility);

    @Query("SELECT a FROM Activity a WHERE a.activityDate = :today")
    List<Activity> findByActivityDate(@Param("today") LocalDate today);

    List<Activity> findByChatGroup_RoomId(Integer roomId);

}