package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "quizoption")
public class QuizOption {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "optionID")
    private Integer optionId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "questionID", nullable = false)
    private Question question;

    @Column(name = "optionText", length = 1000)
    private String optionText;

    @Column(name = "isCorrect")
    private Boolean isCorrect;
}