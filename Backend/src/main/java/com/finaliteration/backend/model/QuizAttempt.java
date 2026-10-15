package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "quizattempt")
public class QuizAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "attemptID")
    private Integer attemptId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "userID", nullable = false)
    private User user;

    @Column(name = "quizID")
    private Integer quizId;

    @Column(name = "typeID")
    private Integer typeId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumns({
            @JoinColumn(name = "quizID", referencedColumnName = "quizID", insertable = false, updatable = false),
            @JoinColumn(name = "typeID", referencedColumnName = "typeID", insertable = false, updatable = false)
    })
    private Quiz quiz;

    @Column(name = "result")
    private Integer result;

    @Column(name = "submittedAt")
    private LocalDateTime submittedAt; //created for tie breaking for challenge quiz
}