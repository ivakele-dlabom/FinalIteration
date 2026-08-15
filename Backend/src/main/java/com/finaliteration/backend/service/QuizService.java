package com.finaliteration.backend.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.finaliteration.backend.model.Quiz;
import com.finaliteration.backend.model.QuizAttempt;
import com.finaliteration.backend.model.QuizQuestion;
import com.finaliteration.backend.model.QuizType;
import com.finaliteration.backend.model.User;
import com.finaliteration.backend.repository.QuizAttemptRepository;
import com.finaliteration.backend.repository.QuizQuestionRepository;
import com.finaliteration.backend.repository.QuizRepository;
import com.finaliteration.backend.dto.request.QuizCreateRequest;
import com.finaliteration.backend.dto.request.QuizQuestionCreateRequest;
import com.finaliteration.backend.dto.response.QuizQuestionResponse;
import com.finaliteration.backend.dto.response.QuizResponse;
import com.finaliteration.backend.dto.request.QuizSubmissionRequest;
import com.finaliteration.backend.dto.response.QuizSubmissionResponse;
import com.finaliteration.backend.exception.ForbiddenActionException;
import com.finaliteration.backend.exception.InvalidQuizDataException;
import com.finaliteration.backend.exception.QuizNotFoundException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuizQuestionRepository quizQuestionRepository;
    private final QuizAttemptRepository quizAttemptRepository;

    public QuizResponse createQuiz(QuizCreateRequest request) {
        User currentUser = getCurrentUser();
        requireAdmin(currentUser);

        validateQuizCreateRequest(request);
        QuizType type = parseQuizType(request.getType());

        Quiz quiz = Quiz.builder()
                .title(request.getTitle())
                .type(type)
                .description(request.getDescription())
                .numberOfQuestions(request.getNumberOfQuestions())
                .openingDate(request.getOpeningDate())
                .closingDate(request.getClosingDate())
                .createdBy(currentUser)
                .build();

        quiz = quizRepository.save(quiz);
        return toQuizResponse(quiz);
    }

    public List<QuizResponse> getOpenQuizzesByType(QuizType type) {
        return quizRepository.findOpenQuizzesByType(type, LocalDateTime.now())
                .stream().map(this::toQuizResponse).toList();
    }

    private void validateQuizCreateRequest(QuizCreateRequest request) {
        List<String> missing = new ArrayList<>();
        if (request.getTitle() == null || request.getTitle().isBlank()) {
            missing.add("title");
        }
        if (request.getType() == null || request.getType().isBlank()) {
            missing.add("type");
        }
        if (request.getOpeningDate() == null) {
            missing.add("openingDate");
        }
        if (request.getClosingDate() == null) {
            missing.add("closingDate");
        }
        if (!missing.isEmpty()) {
            throw new InvalidQuizDataException("Missing required fields: " + String.join(", ", missing));
        }
    }

    private QuizType parseQuizType(String typeStr) {
        try {
            return QuizType.valueOf(typeStr);
        } catch (IllegalArgumentException e) {
            throw new InvalidQuizDataException("Invalid quiz type: " + typeStr);
        }
    }

    public QuizQuestionResponse addQuestion(Integer quizId, QuizQuestionCreateRequest request) {
        User currentUser = getCurrentUser();
        requireAdmin(currentUser);

        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new QuizNotFoundException("Quiz not found: " + quizId));

        validateQuestionCreateRequest(request);

        QuizQuestion question = QuizQuestion.builder()
                .quiz(quiz)
                .questionText(request.getQuestionText())
                .correctAnswer(request.getCorrectAnswer())
                .incorrectAnswers(request.getIncorrectAnswers())
                .imageUrl(request.getImageUrl())
                .build();

        question = quizQuestionRepository.save(question);
        return toQuestionResponse(question);
    }

    private void validateQuestionCreateRequest(QuizQuestionCreateRequest request) {
        List<String> missing = new ArrayList<>();
        if (request.getQuestionText() == null || request.getQuestionText().isBlank()) {
            missing.add("questionText");
        }
        if (request.getCorrectAnswer() == null || request.getCorrectAnswer().isBlank()) {
            missing.add("correctAnswer");
        }
        if (request.getIncorrectAnswers() == null || request.getIncorrectAnswers().size() != 3) {
            missing.add("incorrectAnswers (must contain exactly 3 entries)");
        }
        if (!missing.isEmpty()) {
            throw new InvalidQuizDataException("Invalid question data: " + String.join(", ", missing));
        }
    }

    public List<QuizQuestionResponse> getQuestionsForQuiz(Integer quizId) {
        if (!quizRepository.existsById(quizId)) {
            throw new QuizNotFoundException("Quiz not found: " + quizId);
        }
        return quizQuestionRepository.findByQuizId(quizId)
                .stream().map(this::toQuestionResponse).toList();
    }

    public QuizSubmissionResponse submitQuizAttempt(Integer quizId, QuizSubmissionRequest request) {
        User currentUser = getCurrentUser();
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new QuizNotFoundException("Quiz not found: " + quizId));

        List<QuizQuestion> questions = quizQuestionRepository.findByQuizId(quizId);
        Map<Integer, String> correctById = questions.stream()
                .collect(Collectors.toMap(QuizQuestion::getId, QuizQuestion::getCorrectAnswer));

        Map<String, String> submitted = request.getAnswers() == null ? Map.of() : request.getAnswers();
        int score = 0;
        for (Map.Entry<String, String> entry : submitted.entrySet()) {
            Integer questionId = parseQuestionIdOrNull(entry.getKey());
            if (questionId == null || !correctById.containsKey(questionId)) {
                continue; // unknown question id excluded from scoring
            }
            if (correctById.get(questionId).equals(entry.getValue())) {
                score++;
            }
        }

        QuizAttempt attempt = QuizAttempt.builder()
                .quiz(quiz)
                .user(currentUser)
                .answers(submitted)
                .score(score)
                .submittedAt(LocalDateTime.now())
                .build();
        attempt = quizAttemptRepository.save(attempt);

        return QuizSubmissionResponse.builder()
                .attemptId(attempt.getId())
                .score(score)
                .totalQuestions(questions.size())
                .submittedAt(attempt.getSubmittedAt())
                .build();
    }

    private Integer parseQuestionIdOrNull(String key) {
        try {
            return Integer.valueOf(key);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public List<QuizQuestionResponse> searchQuestionBank(String search) {
        List<QuizQuestion> results = (search == null || search.isBlank())
                ? quizQuestionRepository.findAll()
                : quizQuestionRepository.findByQuestionTextContainingIgnoreCase(search);
        return results.stream().map(this::toQuestionResponse).toList();
    }

    private QuizQuestionResponse toQuestionResponse(QuizQuestion question) {
        return QuizQuestionResponse.builder()
                .id(question.getId())
                .quizId(question.getQuiz().getId())
                .questionText(question.getQuestionText())
                .correctAnswer(question.getCorrectAnswer())
                .incorrectAnswers(question.getIncorrectAnswers())
                .imageUrl(question.getImageUrl())
                .build();
    }

    private QuizResponse toQuizResponse(Quiz quiz) {
        return QuizResponse.builder()
                .id(quiz.getId())
                .title(quiz.getTitle())
                .type(quiz.getType().name())
                .description(quiz.getDescription())
                .numberOfQuestions(quiz.getNumberOfQuestions())
                .openingDate(quiz.getOpeningDate())
                .closingDate(quiz.getClosingDate())
                .createdByUsername(quiz.getCreatedBy().getUsername())
                .build();
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof User)) {
            throw new ForbiddenActionException("No authenticated user found");
        }
        return (User) authentication.getPrincipal();
    }

    private void requireAdmin(User user) {
        if (!"ADMIN".equals(user.getUserRole())) {
            throw new ForbiddenActionException("Admin access required");
        }
    }
}
