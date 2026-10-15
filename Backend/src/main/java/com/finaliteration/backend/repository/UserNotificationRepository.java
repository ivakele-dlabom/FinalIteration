package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.UserNotification;
import com.finaliteration.backend.model.UserNotificationId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserNotificationRepository extends JpaRepository<UserNotification, UserNotificationId> {

    Optional<UserNotification> findByUserIdAndNotificationId(Integer userId, Integer notificationId);
    List<UserNotification> findByUserId(Integer userId);
    void deleteByUserIdAndNotificationId(Integer userId,Integer notificationId);
    List<UserNotification> findByNotificationId(Integer notificationId);
}