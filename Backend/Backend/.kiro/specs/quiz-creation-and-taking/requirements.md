# Requirements Document

## Introduction

This feature adds backend support for quiz creation and quiz taking to the existing Spring Boot application. It introduces three new entities (Quiz, QuizQuestion, QuizAttempt), their repositories and services, and six REST endpoints for creating quizzes, adding questions, retrieving open quizzes by type, retrieving quiz questions, submitting quiz attempts with automatic scoring, and searching a cross-quiz question bank. The feature builds on the existing `User` entity, JWT authentication filter, and Spring Security configuration already implemented in the project. Quiz and question creation are restricted to users whose `userRole` is `ADMIN`; all other operations are available to any authenticated user.

## Glossary

- **Quiz_System**: The backend subsystem responsible for quiz creation, quiz question management, quiz retrieval, quiz submission scoring, and question bank search.
- **Quiz**: A persisted entity representing a named collection of quiz questions with a type, description, scheduled opening/closing dates, question count, and the admin user who created it.
- **QuizQuestion**: A persisted entity representing a single question belonging to exactly one Quiz, with question text, one correct answer, exactly three incorrect answers, and an optional image URL.
- **QuizAttempt**: A persisted entity representing one authenticated user's submitted answers for a Quiz, the computed score, and the submission timestamp.
- **Quiz_Type**: An enumerated value on a Quiz that is either `CASUAL` or `CHALLENGE`.
- **Open_Quiz**: A Quiz whose `openingDate` is less than or equal to the current server time and whose `closingDate` is greater than or equal to the current server time.
- **Admin_User**: An authenticated User whose `userRole` field equals `ADMIN`.
- **Authenticated_User**: A User who has presented a valid JWT that has been verified by the existing `JwtAuthenticationFilter`.
- **Answer_Submission**: A JSON object in a submission request body whose keys are QuizQuestion identifiers (as strings) and whose values are the selected answer text for that question.
- **Question_Bank**: The searchable collection of all persisted QuizQuestion records across all quizzes.

## Requirements

### Requirement 1: Quiz Creation

**User Story:** As an admin, I want to create a new quiz, so that users can later take it.

#### Acceptance Criteria

1. WHEN an Admin_User submits a valid quiz creation request to create a Quiz, THE Quiz_System SHALL persist a new Quiz with the submitted title, type, description, numberOfQuestions, openingDate, closingDate, and the requesting Admin_User set as createdBy.
2. WHEN an Admin_User submits a valid quiz creation request, THE Quiz_System SHALL respond with the created Quiz including its generated identifier.
3. IF an Authenticated_User whose userRole is not ADMIN submits a quiz creation request, THEN THE Quiz_System SHALL respond with HTTP 403 and SHALL NOT persist any Quiz.
4. IF a request to create a Quiz is submitted without a valid JWT, THEN THE Quiz_System SHALL respond with HTTP 401 and SHALL NOT persist any Quiz.
5. IF a quiz creation request omits the title, type, openingDate, or closingDate, THEN THE Quiz_System SHALL respond with HTTP 400 and SHALL NOT persist any Quiz.

### Requirement 2: Quiz Retrieval by Type

**User Story:** As an authenticated user, I want to retrieve currently open quizzes of a given type, so that I can choose one to take.

#### Acceptance Criteria

1. WHEN an Authenticated_User requests quizzes for a given Quiz_Type, THE Quiz_System SHALL respond with the list of Open_Quiz records whose type matches the requested Quiz_Type.
2. WHERE no Open_Quiz record matches the requested Quiz_Type, THE Quiz_System SHALL respond with an empty list.
3. IF a request for quizzes by type is submitted without a valid JWT, THEN THE Quiz_System SHALL respond with HTTP 401.
4. IF a request for quizzes specifies a type value other than CASUAL or CHALLENGE, THEN THE Quiz_System SHALL respond with HTTP 400.

### Requirement 3: Adding Questions to a Quiz

**User Story:** As an admin, I want to add a question to an existing quiz, so that the quiz has content for users to answer.

#### Acceptance Criteria

1. WHEN an Admin_User submits a valid question for an existing Quiz identifier, THE Quiz_System SHALL persist a new QuizQuestion associated with that Quiz, including questionText, correctAnswer, exactly three incorrectAnswers, and imageUrl.
2. WHEN an Admin_User submits a valid question for an existing Quiz identifier, THE Quiz_System SHALL respond with the created QuizQuestion including its generated identifier.
3. IF an Authenticated_User whose userRole is not ADMIN submits a request to add a QuizQuestion, THEN THE Quiz_System SHALL respond with HTTP 403 and SHALL NOT persist any QuizQuestion.
4. IF a request to add a QuizQuestion references a Quiz identifier that does not exist, THEN THE Quiz_System SHALL respond with HTTP 404 and SHALL NOT persist any QuizQuestion.
5. IF a request to add a QuizQuestion omits questionText, correctAnswer, or does not include exactly three incorrectAnswers, THEN THE Quiz_System SHALL respond with HTTP 400 and SHALL NOT persist any QuizQuestion.
6. IF a request to add a QuizQuestion is submitted without a valid JWT, THEN THE Quiz_System SHALL respond with HTTP 401 and SHALL NOT persist any QuizQuestion.

### Requirement 4: Retrieving Questions for a Quiz

**User Story:** As an authenticated user, I want to retrieve all questions for a specific quiz, so that I can take the quiz.

#### Acceptance Criteria

1. WHEN an Authenticated_User requests the questions for an existing Quiz identifier, THE Quiz_System SHALL respond with the list of QuizQuestion records associated with that Quiz.
2. IF a request for questions references a Quiz identifier that does not exist, THEN THE Quiz_System SHALL respond with HTTP 404.
3. IF a request for a quiz's questions is submitted without a valid JWT, THEN THE Quiz_System SHALL respond with HTTP 401.
4. WHERE a Quiz has no associated QuizQuestion records, THE Quiz_System SHALL respond with an empty list.

### Requirement 5: Quiz Submission and Scoring

**User Story:** As an authenticated user, I want to submit my answers for a quiz, so that I can receive my score.

#### Acceptance Criteria

1. WHEN an Authenticated_User submits an Answer_Submission for an existing Quiz identifier, THE Quiz_System SHALL compare each submitted answer string against the correctAnswer of the QuizQuestion identified by the corresponding key.
2. WHEN an Authenticated_User submits an Answer_Submission for an existing Quiz identifier, THE Quiz_System SHALL compute the score as the count of submitted answers whose value equals the correctAnswer of the corresponding QuizQuestion.
3. WHEN an Authenticated_User submits an Answer_Submission for an existing Quiz identifier, THE Quiz_System SHALL persist a new QuizAttempt containing the requesting user, the Quiz, the submitted answers, the computed score, and the current server time as submittedAt.
4. WHEN an Authenticated_User submits an Answer_Submission for an existing Quiz identifier, THE Quiz_System SHALL respond with the computed score and the persisted QuizAttempt identifier.
5. IF a submission references a Quiz identifier that does not exist, THEN THE Quiz_System SHALL respond with HTTP 404 and SHALL NOT persist any QuizAttempt.
6. IF an Answer_Submission includes a key that does not correspond to any QuizQuestion associated with the referenced Quiz, THEN THE Quiz_System SHALL exclude that key from the score computation.
7. IF a quiz submission request is submitted without a valid JWT, THEN THE Quiz_System SHALL respond with HTTP 401 and SHALL NOT persist any QuizAttempt.

### Requirement 6: Question Bank Search

**User Story:** As an authenticated user, I want to search across all existing quiz questions, so that I can find and reuse question content when building a new quiz.

#### Acceptance Criteria

1. WHEN an Authenticated_User requests the question bank without a search parameter, THE Quiz_System SHALL respond with the full list of QuizQuestion records across all quizzes.
2. WHEN an Authenticated_User requests the question bank with a search parameter, THE Quiz_System SHALL respond with the list of QuizQuestion records whose questionText contains the search parameter value as a case-insensitive substring.
3. WHERE no QuizQuestion record matches the search parameter, THE Quiz_System SHALL respond with an empty list.
4. IF a request to the question bank is submitted without a valid JWT, THEN THE Quiz_System SHALL respond with HTTP 401.

### Requirement 7: Authorization Enforcement

**User Story:** As a system operator, I want quiz creation and question authoring restricted to admin users, so that only trusted users control quiz content.

#### Acceptance Criteria

1. THE Quiz_System SHALL determine admin authorization for a request by checking whether the requesting Authenticated_User's userRole equals ADMIN.
2. WHERE an endpoint is designated ADMIN_ONLY, THE Quiz_System SHALL grant access only to requests from an Admin_User.
3. THE Quiz_System SHALL grant access to quiz retrieval, question retrieval, quiz submission, and question bank search endpoints to any Authenticated_User regardless of userRole.
