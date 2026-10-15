package com.finaliteration.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class NewQuestionRequest {
    private Integer speciesId;
    private String questionText;
    private String correctAnswer;
    private List<String> incorrectAnswers;
    private String imageBase64;
    private String imageType;
}