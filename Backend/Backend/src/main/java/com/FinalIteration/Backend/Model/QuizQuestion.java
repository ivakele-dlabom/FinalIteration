package com.FinalIteration.Backend.Model;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "quiz_question")
public class QuizQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "quizQuestionID", nullable = false)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "quizID", nullable = false)
    private Quiz quiz;

    @Column(name = "questionText", nullable = false, length = 1000)
    private String questionText;

    @Column(name = "correctAnswer", nullable = false, length = 500)
    private String correctAnswer;

    @ElementCollection
    @CollectionTable(name = "quiz_question_incorrect_answers", joinColumns = @JoinColumn(name = "quizQuestionID"))
    @Column(name = "incorrectAnswer", length = 500)
    private List<String> incorrectAnswers;

    @Column(name = "imageUrl", length = 1000)
    private String imageUrl;
}
