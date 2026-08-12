# Design Document: Quiz Creation and Taking

## Overview

This feature adds quiz creation, quiz taking, and question-bank search capabilities to the existing Spring Boot backend. It introduces three new JPA entities (`Quiz`, `QuizQuestion`, `QuizAttempt`), their Spring Data repositories, a `QuizService` containing all business logic (admin authorization, validation, scoring), and a `QuizController` exposing six REST endpoints. The design follows the exact package/folder conventions already used by `User`, `AnimalGroup`, `AuthService`, etc. in this codebase.

The feature reuses the existing JWT authentication filter chain (`JwtAuthenticationFilter` + `SecurityConfig`) for authentication, and adds a new authorization mechanism for admin-only operations.

## Package Conventions (matches existing codebase exactly)

| Layer | Folder | Package declaration |
|---|---|---|
| Entities | `src/main/java/com/FinalIteration/Backend/model/` | `com.FinalIteration.Backend.Model` |
| Repositories | `src/main/java/com/FinalIteration/Backend/repository/` | `com.FinalIteration.Backend.Repository` |
| Services | `src/main/java/com/FinalIteration/Backend/service/` | `com.FinalIteration.Backend.Service` |
| Controllers | `src/main/java/com/FinalIteration/Backend/controller/` | `com.FinalIteration.Backend.Controller` |
| DTOs | `src/main/java/com/FinalIteration/Backend/dto/` | `com.FinalIteration.Backend.dto` |
| Exceptions | `src/main/java/com/FinalIteration/Backend/exception/` | `com.FinalIteration.Backend.exception` |

This mirrors the existing `Model.User`, `Repository.UserRepository`, `Service.AuthService`, `Controller.AuthController` pattern confirmed by reading those files. This is a pre-existing inconsistency in the codebase (folder name lowercase, package name capitalized) — the design does not attempt to fix it, it follows it, since introducing a differently-capitalized package for only the new files would break the project's internal consistency and cause import confusion.

## Architecture

```
HTTP Request
    |
JwtAuthenticationFilter (existing) -- validates JWT, sets Authentication in SecurityContext
    |
QuizController -- routes, delegates to QuizService, translates exceptions to HTTP status
    |
QuizService -- admin authorization checks, validation, scoring logic, orchestrates repositories
    |
QuizRepository / QuizQuestionRepository / QuizAttemptRepository / UserRepository (existing)
    |
MySQL / TiDB Cloud (existing datasource, no new config needed)
```

No new datasource configuration is required — the feature uses the already-configured `spring-boot-starter-data-jpa` + `mysql-connector-j` setup. Table names `quiz`, `quiz_question`, and `quiz_attempt` are not reserved words in MySQL and are safe to use directly.

## Admin Authorization Approach — Decision

**Decision: Manual authorization check inside `QuizService`, not `@PreAuthorize`.**

**Rationale:** `SecurityConfig` currently has `@EnableWebSecurity` but **not** `@EnableMethodSecurity`. Adding `@EnableMethodSecurity` purely to support two methods (`createQuiz`, `addQuestion`) is more invasive than necessary — it activates method-level interception project-wide and is a larger change to well-tested existing security wiring than this feature warrants. The codebase's existing authorization-adjacent code (`AuthService`) already uses plain `RuntimeException`-style checks rather than annotation-driven security, so a manual check is more consistent with existing conventions than introducing a new security mechanism.

**Implementation:** `QuizService` resolves the current user (see "Resolving the Current User" below) and checks `user.getUserRole().equals("ADMIN")`. If the check fails, it throws `ForbiddenActionException`, which `GlobalExceptionHandler` maps to HTTP 403. This keeps authorization logic colocated with the business logic it protects, is trivially unit-testable without a Spring Security test context, and requires zero changes to `SecurityConfig`.

## Resolving the Current User

Verified against `JwtAuthenticationFilter`: the filter extracts `email` via `jwtService.extractUsername(token)` (the JWT subject, which `JwtService.generateTokenWithEmail` sets to the user's email), loads a `UserDetails` via `CustomUserDetailsService.loadUserByUsername(email)` (which calls `userRepository.findByEmail(email)`), and places that `UserDetails` as the **principal** of the `UsernamePasswordAuthenticationToken`. Since `Model.User` itself implements `UserDetails`, the principal object placed in the `SecurityContext` is the actual `User` entity — not a wrapped username string.

Therefore `QuizService` resolves the current user like this:

```java
private User getCurrentUser() {
    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
    if (authentication == null || !(authentication.getPrincipal() instanceof User)) {
        throw new ForbiddenActionException("No authenticated user found");
    }
    return (User) authentication.getPrincipal();
}
```

This avoids an extra `UserRepository` lookup by email since the full `User` entity is already the principal. This is the standard pattern for this codebase's exact `JwtAuthenticationFilter` implementation (confirmed by reading the filter and `CustomUserDetailsService`).

## Data Models

### Quiz (`model/Quiz.java`, package `com.FinalIteration.Backend.Model`)

```java
package com.FinalIteration.Backend.Model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "quiz")
public class Quiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "quizID", nullable = false)
    private Integer id;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(name = "quizType", nullable = false, length = 20)
    private QuizType type;

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "numberOfQuestions")
    private Integer numberOfQuestions;

    @Column(name = "openingDate", nullable = false)
    private LocalDateTime openingDate;

    @Column(name = "closingDate", nullable = false)
    private LocalDateTime closingDate;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "createdBy", nullable = false)
    private User createdBy;
}
```

### QuizType (`model/QuizType.java`)

```java
package com.FinalIteration.Backend.Model;

public enum QuizType {
    CASUAL,
    CHALLENGE
}
```

### QuizQuestion (`model/QuizQuestion.java`)

```java
package com.FinalIteration.Backend.Model;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "quiz_question")
public class QuizQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "quizQuestionID", nullable = false)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "quizID", nullable = false)
    private Quiz quiz;

    @Column(name = "questionText", nullable = false, length = 1000)
    private String questionText;

    @Column(name = "correctAnswer", nullable = false, length = 500)
    private String correctAnswer;

    @ElementCollection
    @CollectionTable(name = "quiz_question_incorrect_answers", joinColumns = @JoinColumn(name = "quizQuestionID"))
    @Column(name = "incorrectAnswer", length = 500)
    private List<String> incorrectAnswers;

    @Column(name = "imageUrl", length = 1000)
    private String imageUrl;
}
```

Note: "exactly 3 incorrect answers" is enforced by `QuizService` at the validation layer, not by a database constraint, per the requirement.

### QuizAttempt (`model/QuizAttempt.java`)

```java
package com.FinalIteration.Backend.Model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "quiz_attempt")
public class QuizAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "quizAttemptID", nullable = false)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "quizID", nullable = false)
    private Quiz quiz;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "userID", nullable = false)
    private User user;

    @ElementCollection
    @CollectionTable(name = "quiz_attempt_answers", joinColumns = @JoinColumn(name = "quizAttemptID"))
    @MapKeyColumn(name = "question_id")
    @Column(name = "selected_answer", length = 500)
    private Map<String, String> answers;

    @Column(name = "score", nullable = false)
    private Integer score;

    @Column(name = "submittedAt", nullable = false)
    private LocalDateTime submittedAt;
}
```

## Repositories

### QuizRepository (`repository/QuizRepository.java`, package `com.FinalIteration.Backend.Repository`)

```java
package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.Quiz;
import com.FinalIteration.Backend.Model.QuizType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, Integer> {

    @Query("SELECT q FROM Quiz q WHERE q.type = :type AND q.openingDate <= :now AND q.closingDate >= :now")
    List<Quiz> findOpenQuizzesByType(@Param("type") QuizType type, @Param("now") LocalDateTime now);
}
```

### QuizQuestionRepository (`repository/QuizQuestionRepository.java`)

```java
package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.QuizQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuizQuestionRepository extends JpaRepository<QuizQuestion, Integer> {

    List<QuizQuestion> findByQuizId(Integer quizId);

    List<QuizQuestion> findByQuestionTextContainingIgnoreCase(String search);
}
```

`findAll()` (inherited) is used for the no-search-parameter case in the question bank.

### QuizAttemptRepository (`repository/QuizAttemptRepository.java`)

```java
package com.FinalIteration.Backend.Repository;

import com.FinalIteration.Backend.Model.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Integer> {
}
```

## DTOs (package `com.FinalIteration.Backend.dto`)

```java
// QuizCreateRequest.java
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class QuizCreateRequest {
    private String title;
    private String type;              // validated against QuizType enum names
    private String description;
    private Integer numberOfQuestions;
    private LocalDateTime openingDate;
    private LocalDateTime closingDate;
}

// QuizResponse.java
@Data @Builder @NoArgsConstructor @AllArgsConstructor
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

// QuizQuestionCreateRequest.java
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class QuizQuestionCreateRequest {
    private String questionText;
    private String correctAnswer;
    private List<String> incorrectAnswers;   // must have exactly 3 entries
    private String imageUrl;
}

// QuizQuestionResponse.java
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class QuizQuestionResponse {
    private Integer id;
    private Integer quizId;
    private String questionText;
    private String correctAnswer;
    private List<String> incorrectAnswers;
    private String imageUrl;
}

// QuizSubmissionRequest.java
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class QuizSubmissionRequest {
    private Map<String, String> answers;   // questionId (as string) -> selected answer text
}

// QuizSubmissionResponse.java
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class QuizSubmissionResponse {
    private Integer attemptId;
    private Integer score;
    private Integer totalQuestions;
    private LocalDateTime submittedAt;
}
```

`QuizSubmissionRequest` wraps the map in a field (rather than binding `Map<String,String>` directly as `@RequestBody`) for consistency with every other endpoint in this design using a named request DTO, and to leave room for future fields without a breaking change.

## Exception Handling

The codebase currently has no `GlobalExceptionHandler` (the `exception/` package is empty) and `AuthService` throws plain `RuntimeException` with no centralized translation to HTTP status — Spring Boot's default error handling turns any uncaught exception into a 500. Since none of this feature's required status codes (400/403/404) can be produced correctly by that default behavior, this design introduces a small, feature-scoped `GlobalExceptionHandler` using `@RestControllerAdvice`. This is additive — it does not change `AuthController`'s existing behavior, since `AuthService`'s `RuntimeException`s are not among the handled types (they will keep resulting in 500 as today, unless carried types are matched — see mapping below, which deliberately does not intercept generic `RuntimeException`).

### Custom exceptions (`exception/` package, `com.FinalIteration.Backend.exception`)

```java
public class QuizNotFoundException extends RuntimeException {
    public QuizNotFoundException(String message) { super(message); }
}

public class ForbiddenActionException extends RuntimeException {
    public ForbiddenActionException(String message) { super(message); }
}

public class InvalidQuizDataException extends RuntimeException {
    public InvalidQuizDataException(String message) { super(message); }
}
```

### GlobalExceptionHandler (`exception/GlobalExceptionHandler.java`)

```java
package com.FinalIteration.Backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(QuizNotFoundException.class)
    public ResponseEntity<Map<String, String>> handleNotFound(QuizNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(ForbiddenActionException.class)
    public ResponseEntity<Map<String, String>> handleForbidden(ForbiddenActionException ex) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(InvalidQuizDataException.class)
    public ResponseEntity<Map<String, String>> handleInvalidData(InvalidQuizDataException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", ex.getMessage()));
    }
}
```

HTTP 401 for missing/invalid JWT continues to be produced by the existing `SecurityConfig` filter chain (`anyRequest().authenticated()`) — no change needed there.

## QuizService (`service/QuizService.java`, package `com.FinalIteration.Backend.Service`)

Responsibilities and method signatures:

```java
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

    public List<QuizQuestionResponse> searchQuestionBank(String search) {
        List<QuizQuestion> results = (search == null || search.isBlank())
                ? quizQuestionRepository.findAll()
                : quizQuestionRepository.findByQuestionTextContainingIgnoreCase(search);
        return results.stream().map(this::toQuestionResponse).toList();
    }

    private void requireAdmin(User user) {
        if (!"ADMIN".equals(user.getUserRole())) {
            throw new ForbiddenActionException("Admin access required");
        }
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof User)) {
            throw new ForbiddenActionException("No authenticated user found");
        }
        return (User) authentication.getPrincipal();
    }

    // validateQuizCreateRequest, validateQuestionCreateRequest, parseQuizType,
    // parseQuestionIdOrNull, toQuizResponse, toQuestionResponse: private helpers
}
```

`parseQuizType` throws `InvalidQuizDataException` for a value not equal to `CASUAL` or `CHALLENGE` (used both by `createQuiz` validation and by the controller's `getOpenQuizzesByType` path-variable check).

## QuizController (`controller/QuizController.java`, package `com.FinalIteration.Backend.Controller`)

```java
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
        QuizType quizType = parseTypeOrThrow(type); // InvalidQuizDataException -> 400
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
}
```

### QuestionBankController (`controller/QuestionBankController.java`)

```java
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
```

A separate controller (rather than a method on `QuizController`) is used because `/api/questions/bank` is not nested under `/api/quizzes/{quizId}` — it operates across quizzes, so it does not share `QuizController`'s `@RequestMapping` prefix.

## Error Handling Summary

| Scenario | Exception | HTTP Status |
|---|---|---|
| Missing/invalid JWT | (handled by existing `SecurityConfig` filter chain) | 401 |
| Non-admin calls createQuiz / addQuestion | `ForbiddenActionException` | 403 |
| Quiz id not found (addQuestion, getQuestionsForQuiz, submitQuizAttempt) | `QuizNotFoundException` | 404 |
| Missing required quiz fields / invalid type / wrong incorrect-answer count | `InvalidQuizDataException` | 400 |

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Quiz creation persists and returns matching data

For any valid quiz creation payload (title, type, description, numberOfQuestions, openingDate, closingDate) submitted by an admin user, `createQuiz` SHALL persist a `Quiz` whose fields equal the submitted values and whose `createdBy` equals the requesting admin, and SHALL return a `QuizResponse` with a non-null generated id whose fields match the persisted `Quiz`.

**Validates: Requirements 1.1, 1.2**

### Property 2: Admin-only enforcement on quiz and question creation

For any authenticated user whose `userRole` is not `ADMIN`, and for any valid payload, calling `createQuiz` or `addQuestion` SHALL raise `ForbiddenActionException` and SHALL NOT persist any `Quiz` or `QuizQuestion`.

**Validates: Requirements 1.3, 3.3**

### Property 3: Required quiz fields are enforced

For any quiz creation payload missing `title`, `type`, `openingDate`, or `closingDate`, `createQuiz` SHALL raise `InvalidQuizDataException` and SHALL NOT persist any `Quiz`.

**Validates: Requirements 1.5**

### Property 4: Open-quiz type filtering is correct

For any set of quizzes with randomly generated types and opening/closing dates, and for any requested `QuizType`, `getOpenQuizzesByType` SHALL return exactly the subset of quizzes whose `type` equals the requested type and whose `openingDate` is less than or equal to, and `closingDate` is greater than or equal to, the current time — including the empty list when no quiz satisfies both conditions.

**Validates: Requirements 2.1, 2.2**

### Property 5: Invalid quiz type is rejected

For any string value that does not equal `"CASUAL"` or `"CHALLENGE"` (case-sensitive match against the enum), requesting quizzes by that type value SHALL result in HTTP 400.

**Validates: Requirements 2.4**

### Property 6: Question creation persists and returns matching data for an existing quiz

For any existing `Quiz` and any valid question payload (questionText, correctAnswer, exactly three incorrectAnswers, optional imageUrl) submitted by an admin user, `addQuestion` SHALL persist a `QuizQuestion` associated with that quiz whose fields equal the submitted values, and SHALL return a `QuizQuestionResponse` with a non-null generated id matching the persisted entity.

**Validates: Requirements 3.1, 3.2**

### Property 7: Nonexistent quiz id is rejected consistently

For any quiz id that does not correspond to a persisted `Quiz`, calling `addQuestion`, `getQuestionsForQuiz`, or `submitQuizAttempt` with that id SHALL raise `QuizNotFoundException` (HTTP 404) and SHALL NOT persist any `QuizQuestion` or `QuizAttempt`.

**Validates: Requirements 3.4, 4.2, 5.5**

### Property 8: Exactly-three-incorrect-answers validation

For any question payload where the number of `incorrectAnswers` is not exactly 3 (including 0, 1, 2, 4, or more), or where `questionText` or `correctAnswer` is missing, `addQuestion` SHALL raise `InvalidQuizDataException` and SHALL NOT persist any `QuizQuestion`.

**Validates: Requirements 3.5**

### Property 9: Question retrieval returns exactly the associated set

For any `Quiz` and any randomly generated set of `QuizQuestion` records associated with it (including an empty set), `getQuestionsForQuiz` SHALL return a list containing exactly those questions and no others.

**Validates: Requirements 4.1, 4.4**

### Property 10: Scoring correctness with unknown-key exclusion

For any `Quiz` with a randomly generated set of questions and any submitted answers map containing a mix of correct answers, incorrect answers, missing entries, and keys that do not correspond to any question of that quiz, `submitQuizAttempt` SHALL compute a score equal to the count of submitted entries whose key identifies a question of that quiz and whose value equals that question's `correctAnswer`, SHALL persist a `QuizAttempt` whose `user`, `quiz`, `answers`, and `score` match the operation, and SHALL return a response whose `score` and `attemptId` match the persisted attempt. Adding additional unknown keys to the submission SHALL NOT change the computed score.

**Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.6**

### Property 11: Question bank search is a case-insensitive substring match

For any randomly generated set of `QuizQuestion` records and any search string, `searchQuestionBank` SHALL return exactly the subset of records whose `questionText` contains the search string as a case-insensitive substring, and SHALL return the full set when no search string is provided.

**Validates: Requirements 6.1, 6.2, 6.3**

## Testing Strategy

**Unit tests** cover specific examples and edge cases: a single valid quiz creation, a single 403 case, a single 404 case, a single successful submission with a known expected score, and the no-search-parameter question bank call.

**Property tests** cover the eleven properties above using randomized generators for quiz payloads, question sets, submission maps, and search strings, run with a minimum of 100 iterations each. Property tests exercise `QuizService` directly (bypassing HTTP and the security filter chain) using an in-memory or test database and a manually-constructed `Authentication`/principal in `SecurityContextHolder`, so that admin-role and non-admin-role behavior can both be exercised deterministically per iteration.

HTTP-layer concerns that are already guaranteed by the existing, unmodified `SecurityConfig` (401 for missing/invalid JWT on every endpoint) are covered by a small number of integration tests rather than property tests, since that behavior does not vary with input and is not new logic introduced by this feature.
