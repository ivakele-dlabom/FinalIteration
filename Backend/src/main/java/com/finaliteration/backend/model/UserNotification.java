package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "UserNotification")
@IdClass(UserNotificationId.class)
public class UserNotification {

    @Id
    @Column(name = "userID")
    private Integer userId;

    @Id
    @Column(name = "notificationID")
    private Integer notificationId;
}