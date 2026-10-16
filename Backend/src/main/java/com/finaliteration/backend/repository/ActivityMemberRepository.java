package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.ActivityMember;
import com.finaliteration.backend.model.ActivityMemberId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ActivityMemberRepository extends JpaRepository<ActivityMember, ActivityMemberId> {

    List<ActivityMember> findByUserId(Integer userId);

    List<ActivityMember> findByActivityId(Integer activityId);

    Optional<ActivityMember> findByUserIdAndActivityId(Integer userId, Integer activityId);

    boolean existsByUserIdAndActivityId(Integer userId, Integer activityId);

    long countByActivityId(Integer activityId);
}