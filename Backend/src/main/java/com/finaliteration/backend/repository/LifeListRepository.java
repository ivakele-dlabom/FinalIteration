package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.LifeList;
import com.finaliteration.backend.model.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LifeListRepository extends JpaRepository<LifeList,Integer> {

    @EntityGraph(attributePaths = "user")
    List<LifeList> findByUserID(User userID);
}
