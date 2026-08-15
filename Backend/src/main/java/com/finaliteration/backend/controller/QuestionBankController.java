package com.finaliteration.backend.controller;

import com.finaliteration.backend.service.QuizService;
import com.finaliteration.backend.dto.response.QuizQuestionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/questions/bank")
@RequiredArgsConstructor
public class QuestionBankController {

    private final QuizService quizService;

    @GetMapping
    public ResponseEntity<List<QuizQuestionResponse>> searchQuestionBank(
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(quizService.searchQuestionBank(search));
    }
}
