package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.FriendList;
import com.finaliteration.backend.model.FriendListId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FriendListRepository extends JpaRepository<FriendList, FriendListId> {

    List<FriendList> findByUser1IdOrUser2Id(Integer user1Id, Integer user2Id);
}
