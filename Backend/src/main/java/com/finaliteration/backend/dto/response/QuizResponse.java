package com.finaliteration.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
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
