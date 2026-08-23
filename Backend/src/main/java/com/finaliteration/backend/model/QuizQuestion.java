package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "quizquestion")
@IdClass(QuizQuestionId.class)
public class QuizQuestion {

    @Id
    @Column(name = "quizID")
    private Integer quizId;

    @Id
    @Enumerated(EnumType.ORDINAL)
    @Column(name = "typeID")
    private QuizType quizType;

    @Id
    @Column(name = "questionID")
    private Integer question;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumns({
            @JoinColumn(name = "quizID", referencedColumnName = "quizID", insertable = false, updatable = false),
            @JoinColumn(name = "typeID", referencedColumnName = "typeID", insertable = false, updatable = false)
    })
    private Quiz quiz;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "questionID", insertable = false, updatable = false)
    private Question questionRef;
}