package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.LinkedHashSet;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "Species")
public class Species {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "speciesID")
    private Integer speciesId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @Getter
    @JoinColumn(name = "animalID", nullable = false)
    private AnimalGroup animalGroup;

    @Column (name = "scientificName", nullable = false, length = 50)
    @Getter @Setter
    private String scientificName;

    @Column (name = "commonName",  nullable = false, length = 50)
    @Getter @Setter
    private String commonName;

    @Column (name = "IUCNStatus", nullable = false,length = 50)
    @Getter @Setter
    private String iUCNStatus;

    @Lob
    @Basic(fetch = FetchType.LAZY)
    @Column(name = "rangeMap", nullable = false, columnDefinition = "LONGBLOB")
    @Getter @Setter
    private byte[] rangeMap;

    @Column(name = "animalType", nullable = false, length = 50)
    @Getter @Setter
    private String animalType;

    @Column (name = "generalInfo", nullable = false, length = 1000)
    @Getter @Setter
    private String generalInfo;

    @Column (name = "size", nullable = false, length = 500)
    @Getter @Setter
    private String size;

    @Column (name = "voice", nullable = false, length = 500)
    @Getter @Setter
    private String voice;

    @Column (name = "diet", nullable = false, length = 1000)
    @Getter @Setter
    private String diet;

    @Column (name = "habitat", nullable = false, length = 1000)
    @Getter @Setter
    private String habitat;

    @Column(name = "generalHabits", length = 3000)
    @Getter @Setter
    private String generalHabits;

    @Column (name = "identifyingFeatures", nullable = false, length = 2000)
    @Getter @Setter
    private String identifyingFeatures;

    @Column (name = "breeding", nullable = false, length = 2000)
    @Getter @Setter
    private String breeding;

    @Column (name = "similarSpecies", nullable = false, length = 200)
    @Getter @Setter
    private String similarSpecies;

    @Column (name = "rangeDesc", nullable = false, length = 3000)
    @Getter @Setter
    private String rangeDesc;

    @OneToMany(mappedBy = "speciesID")
    private Set<AnimalFact> animalfacts = new LinkedHashSet<>();

    @OneToMany
    @JoinColumn(name = "speciesID")
    private Set<Question> questions = new LinkedHashSet<>();

    @OneToMany
    @JoinColumn(name = "speciesID")
    private Set<Sighting> sightings = new LinkedHashSet<>();

    @OneToMany
    @JoinColumn(name = "speciesID")
    private Set<SpeciesPhoto> speciesphotos = new LinkedHashSet<>();
}