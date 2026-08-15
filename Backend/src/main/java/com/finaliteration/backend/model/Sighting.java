package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Entity
@Table(name = "sighting")
public class Sighting {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "sightingID", nullable = false)
    private Integer sightingId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "speciesID", nullable = false)
    private Species speciesID;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "listID", nullable = false)
    private LifeList listID;

    @Column(name = "location", nullable = false, length = 50)
    private String location;

    @Column(name = "sightingDate", nullable = false)
    private LocalDate sightingDate;

    @Column(name = "picture")
    private byte[] picture;


}