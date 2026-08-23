package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "casualquiz")
public class CasualQuiz {

    @Id
    @Column(name = "quizID")
    private Integer quizId;

    @Column(name = "typeID")
    private Integer typeId;

    @Column(name = "averageResult")
    private Integer averageResult;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumns({
            @JoinColumn(name = "quizID", referencedColumnName = "quizID", insertable = false, updatable = false),
            @JoinColumn(name = "typeID", referencedColumnName = "typeID", insertable = false, updatable = false)
    })
    private Quiz quiz;
}
