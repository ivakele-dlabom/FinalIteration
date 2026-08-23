package com.finaliteration.backend.dto;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class QuizCreateRequest {
    private String title;
    private String type;
    private String description;
    private Integer numberOfQuestions;
    private LocalDateTime openingDate;
    private LocalDateTime closingDate;
    private List<NewQuestionRequest> newQuestions;
    private List<Integer> existingQuestionIds;
}