package com.finaliteration.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuizQuestionResponse {
    private Integer id;
    private Integer quizId;
    private String questionText;
    private String correctAnswer;
    private List<String> incorrectAnswers;
    private String imageUrl;
}
