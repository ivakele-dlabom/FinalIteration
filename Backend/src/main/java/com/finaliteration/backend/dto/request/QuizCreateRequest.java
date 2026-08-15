package com.finaliteration.backend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuizCreateRequest {
    private String title;
    private String type;
    private String description;
    private Integer numberOfQuestions;
    private LocalDateTime openingDate;
    private LocalDateTime closingDate;
}
