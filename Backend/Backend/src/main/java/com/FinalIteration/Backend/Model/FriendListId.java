package com.finaliteration.backend.model;

import java.io.Serializable;
import java.util.Objects;

public class FriendListId implements Serializable {

    private Integer user1Id;
    private Integer user2Id;

    public FriendListId() {}

    public FriendListId(Integer user1Id, Integer user2Id) {
        this.user1Id = user1Id;
        this.user2Id = user2Id;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        FriendListId that = (FriendListId) o;
        return Objects.equals(user1Id, that.user1Id) && Objects.equals(user2Id, that.user2Id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(user1Id, user2Id);
    }
}
