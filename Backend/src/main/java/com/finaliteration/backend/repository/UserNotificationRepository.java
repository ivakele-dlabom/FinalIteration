package com.finaliteration.backend.repository;

import com.finaliteration.backend.model.UserNotification;
import com.finaliteration.backend.model.UserNotificationId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserNotificationRepository extends JpaRepository<UserNotification, UserNotificationId> {
}