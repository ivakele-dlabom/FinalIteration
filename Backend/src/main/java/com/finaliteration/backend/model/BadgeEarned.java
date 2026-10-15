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
@Table(name = "BadgeEarned")
@IdClass(BadgeEarnedId.class)
public class BadgeEarned {

    @Id
    @Column(name = "badgeID")
    private Integer badgeId;

    @Id
    @Column(name = "userID")
    private Integer userId;

    @Column(name = "dateEarned", nullable = false)
    private LocalDate dateEarned;
    @Builder.Default
    @Column(name = "seen", nullable = false)
    private boolean seen = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "badgeID", insertable = false, updatable = false)
    private Badge badge;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "userID", insertable = false, updatable = false)
    private User user;
}
