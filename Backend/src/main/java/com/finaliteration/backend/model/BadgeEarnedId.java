package com.finaliteration.backend.model;

import java.io.Serializable;
import java.util.Objects;

public class BadgeEarnedId implements Serializable {

    private Integer badgeId;
    private Integer userId;

    public BadgeEarnedId() {}

    public BadgeEarnedId(Integer badgeId, Integer userId) {
        this.badgeId = badgeId;
        this.userId = userId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        BadgeEarnedId that = (BadgeEarnedId) o;
        return Objects.equals(badgeId, that.badgeId) && Objects.equals(userId, that.userId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(badgeId, userId);
    }
}
