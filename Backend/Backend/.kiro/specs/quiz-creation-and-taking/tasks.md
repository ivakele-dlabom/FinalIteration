# Implementation Plan: Quiz Creation and Taking

## Overview

This plan implements quiz creation, quiz question authoring, quiz retrieval, quiz submission scoring, and question bank search on top of the existing Spring Boot backend. Work proceeds bottom-up: enums/entities, repositories, exceptions, DTOs, service logic, and controllers.

**Test tasks skipped for this pass**: all unit test sub-tasks and the integration test task (13) have been marked SKIPPED to prioritize a fast path to working endpoints ahead of a review deadline. Only implementation tasks remain active. Checkpoints 11 and 14 have been reduced to compile-only checks since there are no tests left to run. Test coverage (unit and integration, using standard JUnit 5 and Mockito) should be added back as a follow-up once the endpoints are reviewed.

## Tasks

- [x] 1. Create QuizType enum and entities
  - [x] 1.1 Create `QuizType` enum
    - File: `src/main/java/com/FinalIteration/Backend/model/QuizType.java`, package `com.FinalIteration.Backend.Model`
    - Values: `CASUAL`, `CHALLENGE`
    - _Requirements: 2.4_
  - [x] 1.2 Create `Quiz` entity
    - File: `src/main/java/com/FinalIteration/Backend/model/Quiz.java`, package `com.FinalIteration.Backend.Model`
    - Fields: `id`, `title`, `type` (QuizType), `description`, `numberOfQuestions`, `openingDate`, `closingDate`, `createdBy` (ManyToOne User), per design's `@Table(name = "quiz")` mapping
    - _Requirements: 1.1_
  - [x] 1.3 Create `QuizQuestion` entity
    - File: `src/main/java/com/FinalIteration/Backend/model/QuizQuestion.java`, package `com.FinalIteration.Backend.Model`
    - Fields: `id`, `quiz` (ManyToOne Quiz), `questionText`, `correctAnswer`, `incorrectAnswers` (`@ElementCollection` List<String>), `imageUrl`, per design's `@Table(name = "quiz_question")` mapping
    - _Requirements: 3.1_
  - [x] 1.4 Create `QuizAttempt` entity
    - File: `src/main/java/com/FinalIteration/Backend/model/QuizAttempt.java`, package `com.FinalIteration.Backend.Model`
    - Fields: `id`, `quiz` (ManyToOne Quiz), `user` (ManyToOne User), `answers` (`@ElementCollection` Map<String,String>), `score`, `submittedAt`, per design's `@Table(name = "quiz_attempt")` mapping
    - _Requirements: 5.3_

- [x] 2. Create repositories
  - [x] 2.1 Create `QuizRepository`
    - File: `src/main/java/com/FinalIteration/Backend/repository/QuizRepository.java`, package `com.FinalIteration.Backend.Repository`
    - Extends `JpaRepository<Quiz, Integer>`; add `findOpenQuizzesByType(QuizType type, LocalDateTime now)` query method exactly as specified in design
    - _Requirements: 2.1, 2.2_
  - [x] 2.2 Create `QuizQuestionRepository`
    - File: `src/main/java/com/FinalIteration/Backend/repository/QuizQuestionRepository.java`, package `com.FinalIteration.Backend.Repository`
    - Extends `JpaRepository<QuizQuestion, Integer>`; add `findByQuizId(Integer quizId)` and `findByQuestionTextContainingIgnoreCase(String search)`
    - _Requirements: 4.1, 4.4, 6.2_
  - [x] 2.3 Create `QuizAttemptRepository`
    - File: `src/main/java/com/FinalIteration/Backend/repository/QuizAttemptRepository.java`, package `com.FinalIteration.Backend.Repository`
    - Extends `JpaRepository<QuizAttempt, Integer>`, no custom methods
    - _Requirements: 5.3_

- [x] 3. Create exceptions and global exception handler
  - [x] 3.1 Create custom exception classes
    - Files: `src/main/java/com/FinalIteration/Backend/exception/QuizNotFoundException.java`, `ForbiddenActionException.java`, `InvalidQuizDataException.java`, package `com.FinalIteration.Backend.exception`
    - Each extends `RuntimeException` with a single `String message` constructor
    - _Requirements: 1.3, 1.5, 3.3, 3.4, 3.5, 5.5_
  - [x] 3.2 Create `GlobalExceptionHandler`
    - File: `src/main/java/com/FinalIteration/Backend/exception/GlobalExceptionHandler.java`
    - `@RestControllerAdvice` mapping `QuizNotFoundException` -> 404, `ForbiddenActionException` -> 403, `InvalidQuizDataException` -> 400, per design's exact handler bodies
    - _Requirements: 1.3, 1.5, 3.3, 3.4, 3.5, 5.5_

- [x] 4. Create DTOs
  - [x] 4.1 Create quiz DTOs
    - Files: `src/main/java/com/FinalIteration/Backend/dto/QuizCreateRequest.java`, `QuizResponse.java`, package `com.FinalIteration.Backend.dto`
    - Fields exactly as specified in design (`QuizCreateRequest`: title, type, description, numberOfQuestions, openingDate, closingDate; `QuizResponse`: id, title, type, description, numberOfQuestions, openingDate, closingDate, createdByUsername)
    - _Requirements: 1.1, 1.2_
  - [x] 4.2 Create question DTOs
    - Files: `src/main/java/com/FinalIteration/Backend/dto/QuizQuestionCreateRequest.java`, `QuizQuestionResponse.java`
    - Fields exactly as specified in design
    - _Requirements: 3.1, 3.2, 4.1_
  - [x] 4.3 Create submission DTOs
    - Files: `src/main/java/com/FinalIteration/Backend/dto/QuizSubmissionRequest.java`, `QuizSubmissionResponse.java`
    - Fields exactly as specified in design (`QuizSubmissionRequest`: answers map; `QuizSubmissionResponse`: attemptId, score, totalQuestions, submittedAt)
    - _Requirements: 5.3, 5.4_

- [x] 5. Implement QuizService: creation and admin authorization
  - [x] 5.1 Implement `getCurrentUser()` and `requireAdmin(User)` private helpers
    - File: `src/main/java/com/FinalIteration/Backend/service/QuizService.java`, package `com.FinalIteration.Backend.Service`
    - Resolve principal from `SecurityContextHolder` as `User` per design; throw `ForbiddenActionException` when absent or wrong type or non-admin
    - _Requirements: 7.1, 7.2_
  - [x] 5.2 Implement `createQuiz(QuizCreateRequest)`
    - Validate required fields (title, type, openingDate, closingDate) throwing `InvalidQuizDataException` on omission; parse `type` via `parseQuizType` throwing `InvalidQuizDataException` on invalid value; persist `Quiz` with `createdBy` set to current admin; return `QuizResponse`
    - _Requirements: 1.1, 1.2, 1.3, 1.5_
  - [x]* 5.3 Write unit tests for quiz creation persistence (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: a typical valid creation request (returned `QuizResponse` matches submitted fields and `createdBy` is the current admin), and a boundary case with only the required fields set (optional `description` omitted)
    - **Validates: Requirements 1.1, 1.2**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 5.4 Write unit tests for admin-only enforcement on quiz creation (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: an admin user succeeds, and a non-admin user is rejected with `ForbiddenActionException` (createQuiz portion)
    - **Validates: Requirements 1.3**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 5.5 Write unit tests for required quiz fields validation (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: a request missing `title`, a request missing `type`, and a request missing `openingDate`/`closingDate`, each expected to throw `InvalidQuizDataException`
    - **Validates: Requirements 1.5**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 5.6 Write unit test for a single successful quiz creation example (SKIPPED — deprioritized for fast MVP delivery)
    - _Requirements: 1.1, 1.2_
    - SKIPPED — deprioritized for fast MVP delivery per user request

- [x] 6. Implement QuizService: open quiz retrieval by type
  - [x] 6.1 Implement `getOpenQuizzesByType(QuizType)` and `parseQuizType(String)`
    - Query `QuizRepository.findOpenQuizzesByType` with current time; map results to `QuizResponse`; `parseQuizType` throws `InvalidQuizDataException` for values other than `CASUAL`/`CHALLENGE`
    - _Requirements: 2.1, 2.2, 2.4_
  - [x]* 6.2 Write unit tests for open-quiz type filtering (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: quizzes of the requested type that are currently open are returned, and quizzes of a different type or outside the opening/closing window are excluded
    - **Validates: Requirements 2.1, 2.2**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 6.3 Write unit tests for invalid quiz type rejection (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: a valid type string (`CASUAL`/`CHALLENGE`) parses successfully, and an unrecognized type string throws `InvalidQuizDataException`
    - **Validates: Requirements 2.4**
    - SKIPPED — deprioritized for fast MVP delivery per user request

- [x] 7. Implement QuizService: adding questions to a quiz
  - [x] 7.1 Implement `addQuestion(Integer, QuizQuestionCreateRequest)` and `validateQuestionCreateRequest`
    - Enforce admin via `requireAdmin`; look up `Quiz` throwing `QuizNotFoundException` when absent; validate questionText, correctAnswer present and exactly 3 incorrectAnswers throwing `InvalidQuizDataException` otherwise; persist `QuizQuestion`; return `QuizQuestionResponse`
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  - [x]* 7.2 Write unit tests for question creation persistence (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: a typical valid question added to an existing quiz returns a `QuizQuestionResponse` matching the submitted data
    - **Validates: Requirements 3.1, 3.2**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 7.3 Write unit tests for admin-only enforcement on question creation (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: an admin user succeeds, and a non-admin user is rejected with `ForbiddenActionException` (addQuestion portion)
    - **Validates: Requirements 3.3**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 7.4 Write unit tests for exactly-three-incorrect-answers validation (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: exactly 3 incorrect answers succeeds, 2 incorrect answers is rejected (below boundary), and 4 incorrect answers is rejected (above boundary), each non-matching case throwing `InvalidQuizDataException`
    - **Validates: Requirements 3.5**
    - SKIPPED — deprioritized for fast MVP delivery per user request

- [x] 8. Implement QuizService: question retrieval for a quiz
  - [x] 8.1 Implement `getQuestionsForQuiz(Integer)`
    - Check `quizRepository.existsById`, throw `QuizNotFoundException` when absent; return list of `QuizQuestionResponse` from `quizQuestionRepository.findByQuizId`
    - _Requirements: 4.1, 4.2, 4.4_
  - [x]* 8.2 Write unit tests for question retrieval scoping (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: a quiz with multiple questions returns exactly its associated questions, and a quiz with no questions returns an empty list
    - **Validates: Requirements 4.1, 4.4**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 8.3 Write unit tests for nonexistent quiz id on question retrieval (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: a nonexistent quiz id throws `QuizNotFoundException` (getQuestionsForQuiz portion)
    - **Validates: Requirements 4.2**
    - SKIPPED — deprioritized for fast MVP delivery per user request

- [x] 9. Implement QuizService: quiz submission and scoring
  - [x] 9.1 Implement `submitQuizAttempt(Integer, QuizSubmissionRequest)`
    - Look up `Quiz` throwing `QuizNotFoundException` when absent; build correct-answer map from `QuizQuestion`s; score submitted answers excluding unknown keys; persist `QuizAttempt` with current user, quiz, answers, score, submittedAt; return `QuizSubmissionResponse`
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_
  - [x]* 9.2 Write unit tests for scoring correctness with unknown-key exclusion (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: all-correct answers score full marks, a mix of correct/incorrect answers scores partial marks, and submitted answers containing keys not matching any question in the quiz are excluded from scoring
    - **Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.6**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 9.3 Write unit tests for nonexistent quiz id on submission (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: a nonexistent quiz id throws `QuizNotFoundException` (submitQuizAttempt portion)
    - **Validates: Requirements 5.5**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 9.4 Write unit test for a single successful submission with a known expected score (SKIPPED — deprioritized for fast MVP delivery)
    - _Requirements: 5.1, 5.2, 5.3, 5.4_
    - SKIPPED — deprioritized for fast MVP delivery per user request

- [x] 10. Implement QuizService: question bank search
  - [x] 10.1 Implement `searchQuestionBank(String)`
    - Return `findAll()` mapped to `QuizQuestionResponse` when search is null/blank, otherwise `findByQuestionTextContainingIgnoreCase(search)` mapped the same way
    - _Requirements: 6.1, 6.2, 6.3_
  - [x]* 10.2 Write unit tests for question bank search (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: a search term matching a substring of a question's text (case-insensitive) returns the matching question, and a search term with no matches returns an empty list
    - **Validates: Requirements 6.1, 6.2, 6.3**
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 10.3 Write unit test for the no-search-parameter question bank call (SKIPPED — deprioritized for fast MVP delivery)
    - _Requirements: 6.1_
    - SKIPPED — deprioritized for fast MVP delivery per user request

- [ ] 11. Checkpoint - compile check
  - Ensure the project compiles successfully, ask the user if questions arise.

- [x] 12. Implement controllers
  - [x] 12.1 Implement `QuizController`
    - File: `src/main/java/com/FinalIteration/Backend/controller/QuizController.java`, package `com.FinalIteration.Backend.Controller`
    - Endpoints: `POST /api/quizzes`, `GET /api/quizzes/{type}` (with `parseTypeOrThrow` mapping invalid type to `InvalidQuizDataException`), `POST /api/quizzes/{quizId}/questions`, `GET /api/quizzes/{quizId}/questions`, `POST /api/quizzes/{quizId}/submit`, delegating to `QuizService`
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2, 5.3, 5.4, 5.5, 5.7_
  - [x] 12.2 Implement `QuestionBankController`
    - File: `src/main/java/com/FinalIteration/Backend/controller/QuestionBankController.java`, package `com.FinalIteration.Backend.Controller`
    - Endpoint: `GET /api/questions/bank?search=` delegating to `QuizService.searchQuestionBank`
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 13. Write integration tests covering all endpoints (SKIPPED — deprioritized for fast MVP delivery)
  - [x]* 13.1 Write integration test for quiz creation endpoint (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: admin success (200 with created Quiz), non-admin (403), missing JWT (401), missing required field (400)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 13.2 Write integration test for open quizzes by type endpoint (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: valid type returns matching open quizzes, no match returns empty list, missing JWT (401), invalid type value (400)
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 13.3 Write integration test for add question endpoint (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: admin success (200), non-admin (403), nonexistent quiz id (404), invalid payload (400), missing JWT (401)
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 13.4 Write integration test for get questions for quiz endpoint (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: existing quiz with questions, existing quiz with no questions (empty list), nonexistent quiz id (404), missing JWT (401)
    - _Requirements: 4.1, 4.2, 4.3, 4.4_
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 13.5 Write integration test for quiz submission endpoint (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: correct scoring for a mix of correct/incorrect/unknown-key answers, nonexistent quiz id (404), missing JWT (401)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7_
    - SKIPPED — deprioritized for fast MVP delivery per user request
  - [x]* 13.6 Write integration test for question bank search endpoint (SKIPPED — deprioritized for fast MVP delivery)
    - Cover: no search parameter returns full list, search parameter returns case-insensitive substring matches, no match returns empty list, missing JWT (401)
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
    - SKIPPED — deprioritized for fast MVP delivery per user request

- [ ] 14. Final checkpoint - Final compile check
  - Ensure the project compiles successfully, ask the user if questions arise.

## Notes

- All unit test sub-tasks (5.3-5.6, 6.2-6.3, 7.2-7.4, 8.2-8.3, 9.2-9.4, 10.2-10.3) and the entire integration test task (13, sub-tasks 13.1-13.6) are marked SKIPPED for this pass — deprioritized for fast MVP delivery to get working endpoints ready ahead of a review deadline. Test coverage (unit and integration, using standard JUnit 5 and Mockito) should be added back as a follow-up.
- Checkpoints 11 and 14 are lightweight compile-only checks since there are no tests left to run in this pass.
- Package folders use lowercase (`model`, `repository`, `service`, `controller`) while package declarations for model/repository/service/controller use capitalized names (`Model`, `Repository`, `Service`, `Controller`), matching the pre-existing codebase convention documented in design.md.
- Each task references specific requirement clauses for traceability.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2"] },
    { "id": 2, "tasks": ["1.3"] },
    { "id": 3, "tasks": ["1.4", "2.1"] },
    { "id": 4, "tasks": ["2.2", "2.3", "3.1"] },
    { "id": 5, "tasks": ["3.2", "4.1", "4.2", "4.3"] },
    { "id": 6, "tasks": ["5.1"] },
    { "id": 7, "tasks": ["5.2", "6.1"] },
    { "id": 8, "tasks": ["7.1"] },
    { "id": 9, "tasks": ["8.1"] },
    { "id": 10, "tasks": ["9.1"] },
    { "id": 11, "tasks": ["10.1"] },
    { "id": 12, "tasks": ["12.1", "12.2"] }
  ]
}
```
