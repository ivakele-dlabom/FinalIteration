package com.FinalIteration.Backend.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "animalfact")
public class AnimalFact {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "factID", nullable = false)
    private Integer id;

    @Column(name = "factDescription", nullable = false, length = 1000)
    private String factDescription;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "speciesID", nullable = false)
    private Species speciesID;


}