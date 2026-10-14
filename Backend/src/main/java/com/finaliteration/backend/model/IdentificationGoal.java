package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "identificationgoal")
public class IdentificationGoal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "identificationID")
    private Integer identificationId;

    @ManyToOne
    @JoinColumn(name = "userID", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "animalID")
    private AnimalGroup animalGroup;

    @Column(name = "goalName", nullable = false, length = 100)
    private String goalName;

    @Column(name = "goalDescription", length = 1000)
    private String goalDescription;

    @Column(name = "goalNum", nullable = false)
    private Integer goalNum;

    @Column(name = "createdDate")
    private LocalDate createdDate;
}