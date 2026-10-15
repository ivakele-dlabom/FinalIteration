package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "challengequiz")
public class ChallengeQuiz {

    @Id
    @Column(name = "quizID")
    private Integer quizId;

    @Column(name = "typeID")
    private Integer typeId;

    @Column(name = "attempted")
    private Boolean attempted;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumns({
            @JoinColumn(name = "quizID", referencedColumnName = "quizID", insertable = false, updatable = false),
            @JoinColumn(name = "typeID", referencedColumnName = "typeID", insertable = false, updatable = false)
    })
    private Quiz quiz;

    @Column(name = "winnerUserID")
    private Integer winnerUserId;

    @Column(name = "winnerDetermined")
    private Boolean winnerDetermined;


}
