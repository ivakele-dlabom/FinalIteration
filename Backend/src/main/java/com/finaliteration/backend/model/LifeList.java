package com.finaliteration.backend.model;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "lifelist")
public class LifeList {
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "userID", nullable = false)
    private User userID;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "listID", nullable = false)
    private Integer id;
}
