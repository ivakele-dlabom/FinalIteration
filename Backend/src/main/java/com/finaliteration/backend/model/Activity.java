package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.LinkedHashSet;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "Activity")
public class Activity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "activityID")
    private Integer activityId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "roomID")
    private ChatGroup chatGroup;

    @Column(name = "title", nullable = false, length = 50)
    private String title;

    @Column(name = "aDescription", length = 1000)
    private String description;

    @Column(name = "location", nullable = false, length = 100)
    private String location;

    @Column(name = "activityDate", nullable = false)
    private LocalDate activityDate;

    @Column(name = "activityTime", nullable = false)
    private LocalTime activityTime;

    @Column(name = "visibility", nullable = false, length = 7)
    private String visibility;

    @OneToMany
    @JoinColumn(name = "activityID", insertable = false, updatable = false)
    private Set<ActivityMember> members = new LinkedHashSet<>();
}