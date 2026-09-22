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
@Table(name = "activitymember")
@IdClass(ActivityMemberId.class)
public class ActivityMember {

    @Id
    @Column(name = "userID")
    private Integer userId;

    @Id
    @Column(name = "activityID")
    private Integer activityId;

    @Column(name = "isAdmin", nullable = false)
    private boolean isAdmin;
}