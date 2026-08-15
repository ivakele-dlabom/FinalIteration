package com.finaliteration.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class QuizSubmissionResponse {

    private Integer attemptId;
    private Integer score;
    private Integer totalQuestions;
    private LocalDateTime submittedAt;
}
