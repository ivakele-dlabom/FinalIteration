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
@Table(name = "FriendList")
@IdClass(FriendListId.class)
public class FriendList {

    @Id
    @Column(name = "user1ID")
    private Integer user1Id;

    @Id
    @Column(name = "user2ID")
    private Integer user2Id;
}
