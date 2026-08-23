package com.finaliteration.backend.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class QuizQuestionResponse {
    private Integer questionId;
    private String questionText;
    private Integer speciesId;
    private List<OptionResponse> options;

    @Data
    @Builder
    public static class OptionResponse {
        private Integer optionId;
        private String optionText;
        private Boolean isCorrect;
    }
}