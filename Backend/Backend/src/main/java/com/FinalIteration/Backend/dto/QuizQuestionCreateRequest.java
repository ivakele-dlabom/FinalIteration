package com.FinalIteration.Backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuizQuestionCreateRequest {
    private String questionText;
    private String correctAnswer;
    private List<String> incorrectAnswers;
    private String imageUrl;
}
