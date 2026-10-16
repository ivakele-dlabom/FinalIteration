package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Integer> {
    List<Notification> findByActivityActivityId(Integer activityId);

    List<Notification> findBySender_UserIdOrRecipient_UserId(Integer senderUserId, Integer recipientUserId);

    List<Notification> findByChatGroup_RoomId(Integer roomId);
}