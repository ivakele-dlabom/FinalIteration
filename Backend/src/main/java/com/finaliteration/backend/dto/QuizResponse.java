package com.finaliteration.backend.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class QuizResponse {
    private Integer id;
    private String title;
    private String type;
    private String description;
    private Integer numberOfQuestions;
    private LocalDateTime openingDate;
    private LocalDateTime closingDate;
    private String createdByUsername;
}