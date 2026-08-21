package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "GroupMembership")
@IdClass(GroupMembershipId.class)
public class GroupMembership {

    @Id
    @Column(name = "userID")
    private Integer userId;

    @Id
    @Column(name = "roomID")
    private Integer roomId;

    @Column(name = "joinedDate")
    private LocalDate joinedDate;
}
