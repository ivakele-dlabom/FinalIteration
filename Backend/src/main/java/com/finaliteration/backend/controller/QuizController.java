package com.finaliteration.backend.controller;

import com.finaliteration.backend.dto.request.QuizCreateRequest;
import com.finaliteration.backend.dto.request.QuizQuestionCreateRequest;
import com.finaliteration.backend.dto.request.QuizSubmissionRequest;
import com.finaliteration.backend.dto.response.QuizQuestionResponse;
import com.finaliteration.backend.dto.response.QuizResponse;
import com.finaliteration.backend.dto.response.QuizSubmissionResponse;
import com.finaliteration.backend.model.QuizType;
import com.finaliteration.backend.service.QuizService;
import com.finaliteration.backend.exception.InvalidQuizDataException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;

    @PostMapping
    public ResponseEntity<QuizResponse> createQuiz(@RequestBody QuizCreateRequest request) {
        return ResponseEntity.ok(quizService.createQuiz(request));
    }

    @GetMapping("/{type}")
    public ResponseEntity<List<QuizResponse>> getOpenQuizzesByType(@PathVariable String type) {
        QuizType quizType = parseTypeOrThrow(type);
        return ResponseEntity.ok(quizService.getOpenQuizzesByType(quizType));
    }

    @PostMapping("/{quizId}/questions")
    public ResponseEntity<QuizQuestionResponse> addQuestion(
            @PathVariable Integer quizId, @RequestBody QuizQuestionCreateRequest request) {
        return ResponseEntity.ok(quizService.addQuestion(quizId, request));
    }

    @GetMapping("/{quizId}/questions")
    public ResponseEntity<List<QuizQuestionResponse>> getQuestionsForQuiz(@PathVariable Integer quizId) {
        return ResponseEntity.ok(quizService.getQuestionsForQuiz(quizId));
    }

    @PostMapping("/{quizId}/submit")
    public ResponseEntity<QuizSubmissionResponse> submitQuizAttempt(
            @PathVariable Integer quizId, @RequestBody QuizSubmissionRequest request) {
        return ResponseEntity.ok(quizService.submitQuizAttempt(quizId, request));
    }

    private QuizType parseTypeOrThrow(String type) {
        try {
            return QuizType.valueOf(type);
        } catch (IllegalArgumentException e) {
            throw new InvalidQuizDataException("Invalid quiz type: " + type);
        }
    }
}
