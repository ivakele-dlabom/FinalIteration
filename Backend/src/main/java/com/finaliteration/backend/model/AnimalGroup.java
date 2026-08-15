package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "animalgroup")
public class AnimalGroup {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "animalID", nullable = false)
    private Integer animalID;

    @Column(name = "anName", nullable = false, length = 50)
    private String anName;

    @Column(name = "anDescription", nullable = false, length = 1000)
    private String anDescription;


}