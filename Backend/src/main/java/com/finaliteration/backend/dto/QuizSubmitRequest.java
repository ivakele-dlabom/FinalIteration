package com.finaliteration.backend.dto;

import lombok.Data;

import java.util.Map;

@Data
public class QuizSubmitRequest {
    private Map<Integer,Integer>answers;
}
