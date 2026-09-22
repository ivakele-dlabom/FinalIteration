package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.GroupMembership;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GroupMembershipRepository extends JpaRepository<GroupMembership, Integer> {

    List<GroupMembership> findByUserId(Integer userId);

    List<GroupMembership> findByRoomId(Integer roomId);

    boolean existsByUserIdAndRoomId(Integer userId, Integer roomId);

    void deleteByUserIdAndRoomId(Integer userId, Integer roomId);

    long countByRoomId(Integer roomId);
}
