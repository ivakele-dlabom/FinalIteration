package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "Badge")
public class Badge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "badgeID")
    private Integer badgeId;

    @Column(name = "badgeName", nullable = false, length = 50)
    private String badgeName;

    @Column(name = "badgeDescription", nullable = false, length = 100)
    private String badgeDescription;

    @Column(name = "badgeImgType", length = 50)
    private String badgeImgType;

    @Lob
    @Basic(fetch = FetchType.LAZY)
    @Column(name = "badgeImg", columnDefinition = "LONGBLOB")
    private byte[] badgeImg;

    @Enumerated(EnumType.STRING)
    @Column(name = "criteriaType", nullable = false, length = 30)
    private BadgeCriteriaType criteriaType;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "animalID")
    private AnimalGroup animalGroup;

    @Column(name = "requiredCount")
    private Integer requiredCount;
    @Column(name = "earnedMessage", nullable = false, length = 255)
    private String earnedMessage;
}