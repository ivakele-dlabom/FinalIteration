package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "quiz")
@IdClass(QuizId.class)
public class Quiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "quizID", nullable = false)
    private Integer id;

    @Id
    @Enumerated(EnumType.ORDINAL)
    @Column(name = "typeID", nullable = false)
    private QuizType type;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "numberOfQuestions")
    private Integer numberOfQuestions;

    @Column(name = "openingDate", nullable = false)
    private LocalDateTime openingDate;

    @Column(name = "closingDate", nullable = false)
    private LocalDateTime closingDate;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "createdBy", nullable = false)
    private User createdBy;
}