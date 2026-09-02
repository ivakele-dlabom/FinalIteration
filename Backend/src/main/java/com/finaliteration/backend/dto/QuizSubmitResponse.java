package com.finaliteration.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class QuizSubmitResponse {
    private Integer attemptId;
    private Integer totalQuestions;

    private Integer correctAnswers;
    private Integer resultPercentage;
}
