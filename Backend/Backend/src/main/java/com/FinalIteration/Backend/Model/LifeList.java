package com.FinalIteration.Backend.Model;

import io.micrometer.observation.Observation;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "lifelist")
public class LifeList {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "listID", nullable = false)
    private Integer id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "userID", nullable = false)
    private User userID;


    //List of sightings
    @OneToMany (mappedBy = "lifelist", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Sighting> observations = new ArrayList<>();
}