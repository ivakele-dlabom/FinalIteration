package com.finaliteration.backend.repository;

import com.finaliteration.backend.dto.LifeListSummaryRequest;
import com.finaliteration.backend.model.AnimalGroup;
import com.finaliteration.backend.model.Sighting;
import com.finaliteration.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SightingRepository extends JpaRepository<Sighting,Integer> {

    List<Sighting> findByListId(int listId);

    List<Sighting> findBySpeciesId(int id);

    List<Sighting> findByListIdOrderBySightingDateDesc(int listId);

    Sighting getSightingById(int sightingId);

    @Query("SELECT COUNT(s) FROM Sighting s " +
            "WHERE s.listId.userID = :user AND s.speciesId.animalGroup = :animalGroup")
    long countByUserAndAnimalGroup(@Param("user") User user, @Param("animalGroup") AnimalGroup animalGroup);

    //Get a summary list for life list view
    @Query("SELECT new com.finaliteration.backend.dto.LifeListSummaryRequest(sp.speciesId, sp.commonName, COUNT(s))" +
    "FROM Sighting s " +
    "JOIN s.speciesId sp " +
    "WHERE s.listId.userID.userId = :userId " +
    "GROUP BY sp.speciesId, sp.commonName")
    List<LifeListSummaryRequest> getSpeciesSummaryForUser(@Param("userId") Integer userId);

    //Get detailed list for view sighting view
    @Query ("SELECT s FROM Sighting s " +
    "WHERE s.listId.userID.userId = :userId AND s.speciesId.speciesId = :speciesId")
    List<Sighting> getSightingsForUserAndSpecies(@Param("userId") Integer userId, @Param("speciesId") Integer speciesId);

    //Get all sightings for a user, most recent first (used for the landing page recent sightings)
    @Query("SELECT s FROM Sighting s " +
    "WHERE s.listId.userID.userId = :userId " +
    "ORDER BY s.sightingDate DESC")
    List<Sighting> getRecentSightingsForUser(@Param("userId") Integer userId);
    //query done by cardin for identification goal progress to show number of sightings per user
    @Query("SELECT COUNT (DISTINCT s.speciesId.speciesId) FROM Sighting s WHERE s.listId.userID.userId= :userId")
    long countDistinctSpeciesByUserId(@Param("userId") Integer userId);

    @Query("SELECT COUNT (DISTINCT s.speciesId.speciesId)FROM Sighting s " + "WHERE s.listId.userID.userId = :userId AND s.sightingDate>= :since")
    long countDistinctSpeciesSince(@Param("userId") Integer userId, @Param("since")LocalDate since);

    @Query("SELECT COUNT (DISTINCT s.speciesId.speciesId) FROM Sighting s " + "WHERE s.listId.userID.userId = :userId AND s.speciesId.animalGroup= :animalGroup " + "AND s.sightingDate>= :since")
    long countDistinctSpeciesInGroupSince(@Param("userId") Integer userId, @Param("animalGroup") AnimalGroup group, @Param("since") LocalDate since);
}
