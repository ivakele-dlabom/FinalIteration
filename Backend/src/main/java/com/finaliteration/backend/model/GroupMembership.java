package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "GroupMembership")
public class GroupMembership {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "membershipID")
    private Integer membershipId;

    @Column(name = "roomID", nullable = false)
    private Integer roomId;

    @Column(name = "userID", nullable = false)
    private Integer userId;

    @Column(name = "joinedDate")
    private LocalDateTime joinedDate;

    @Column(name = "memberStatus", length = 20)
    private String memberStatus;
}
