package com.finaliteration.backend.model;

import java.io.Serializable;
import java.util.Objects;

public class UserNotificationId implements Serializable {

    private Integer userId;
    private Integer notificationId;

    public UserNotificationId() {}

    public UserNotificationId(Integer userId, Integer notificationId) {
        this.userId = userId;
        this.notificationId = notificationId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        UserNotificationId that = (UserNotificationId) o;
        return Objects.equals(userId, that.userId) && Objects.equals(notificationId, that.notificationId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(userId, notificationId);
    }
}