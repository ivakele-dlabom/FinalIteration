package com.finaliteration.backend.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.finaliteration.backend.model.*;
import com.finaliteration.backend.repository.*;
import com.finaliteration.backend.dto.*;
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
    private final QuestionRepository questionRepository;
    private final QuizOptionRepository quizOptionRepository;
    private final SpeciesRepository speciesRepository;
    private final CasualQuizRepository casualQuizRepository;
    private final ChallengeQuizRepository challengeQuizRepository;
    private final QuestionImageRepository questionImageRepository;

    @Transactional
    public QuizResponse createQuiz(QuizCreateRequest request) {
        User currentUser = getCurrentUser();
        requireAdmin(currentUser);

        validateQuizCreateRequest(request);
        QuizType type = parseQuizType(request.getType());
        if (type==QuizType.CHALLENGE){
            LocalDate d=request.getOpeningDate().toLocalDate();
            LocalDateTime monthStart=d.withDayOfMonth(1).atStartOfDay();
            LocalDateTime monthEnd=d.withDayOfMonth(d.lengthOfMonth()).atTime(LocalTime.MAX);
            if (!quizRepository.findChallengeQuizzesOpeningBetween(monthStart,monthEnd).isEmpty()){
                throw new InvalidQuizDataException("A challenge quiz already exists for " + d.getMonth() + " " + d.getYear());
            }
        }

        Quiz quiz = Quiz.builder()
                .type(type)
                .title(request.getTitle())
                .description(request.getDescription())
                .numberOfQuestions(request.getNumberOfQuestions())
                .openingDate(request.getOpeningDate())
                .closingDate(request.getClosingDate())
                .createdBy(currentUser)
                .build();

        quiz = quizRepository.save(quiz);
        if (type == QuizType.CASUAL) {
            CasualQuiz casualQuiz = CasualQuiz.builder()
                    .quizId(quiz.getId())
                    .typeId(0)
                    .averageResult(null)
                    .build();
            casualQuizRepository.save(casualQuiz);
        } else {
            ChallengeQuiz challengeQuiz = ChallengeQuiz.builder()
                    .quizId(quiz.getId())
                    .typeId(1)
                    .attempted(false)
                    .winnerDetermined(false)
                    .build();
            challengeQuizRepository.save(challengeQuiz);
        }

        List<Integer> questionIds = new ArrayList<>();

        if (request.getNewQuestions() != null) {
            for (NewQuestionRequest nq : request.getNewQuestions()) {
                Species species = speciesRepository.findById(nq.getSpeciesId())
                        .orElseThrow(() -> new InvalidQuizDataException(
                                "Species not found: " + nq.getSpeciesId()));

                Question question = new Question();
                question.setSpeciesID(species);
                question.setQuestionText(nq.getQuestionText());
                question = questionRepository.save(question);

                if (nq.getImageBase64()!=null && !nq.getImageBase64().isBlank()){
                    saveQuestionImage(question.getId(),nq.getImageBase64(),nq.getImageType());
                }

                QuizOption correct = QuizOption.builder()
                        .question(question)
                        .optionText(nq.getCorrectAnswer())
                        .isCorrect(true)
                        .build();
                quizOptionRepository.save(correct);

                for (String incorrect : nq.getIncorrectAnswers()) {
                    QuizOption wrong = QuizOption.builder()
                            .question(question)
                            .optionText(incorrect)
                            .isCorrect(false)
                            .build();
                    quizOptionRepository.save(wrong);
                }

                questionIds.add(question.getId());
            }
        }

        //bank questions
        if (request.getExistingQuestionIds() != null) {
            for (Integer qid : request.getExistingQuestionIds()) {
                if (!questionRepository.existsById(qid)) {
                    throw new InvalidQuizDataException("Question not found: " + qid);
                }
                questionIds.add(qid);
            }
        }

        for (Integer qid : questionIds) {
            QuizQuestion link = QuizQuestion.builder()
                    .quizId(quiz.getId())
                    .quizType(type)
                    .question(qid)
                    .build();
            quizQuestionRepository.save(link);
        }

        return toQuizResponse(quiz);
    }

    public List<QuizResponse> getOpenQuizzesByType(QuizType type) {
        return quizRepository.findOpenQuizzesByType(type, LocalDateTime.now())
                .stream().map(this::toQuizResponse).toList();
    }

    private void validateQuizCreateRequest(QuizCreateRequest request) {
        List<String> missing = new ArrayList<>();
        if (request.getTitle() == null || request.getTitle().isBlank()) missing.add("title");
        if (request.getType() == null || request.getType().isBlank()) missing.add("type");
        if (request.getOpeningDate() == null) missing.add("openingDate");
        if (request.getClosingDate() == null) missing.add("closingDate");
        if (!missing.isEmpty()) {
            throw new InvalidQuizDataException("Missing required fields: " + String.join(", ", missing));
        }
        LocalDate today=LocalDate.now();
        if (request.getOpeningDate().toLocalDate().isBefore(today) || request.getClosingDate().toLocalDate().isBefore(today)){
            throw new InvalidQuizDataException("Opening and closing dates cannot be in the past");
        }

        if (!request.getClosingDate().isAfter(request.getOpeningDate())){
            throw new InvalidQuizDataException("Closing date must be after opening date");
        }
    }

    private QuizType parseQuizType(String typeStr) {
        try {
            return QuizType.valueOf(typeStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new InvalidQuizDataException("Invalid quiz type: " + typeStr);
        }
    }
    private void saveQuestionImage(Integer questionId,String base64,String type){
        if (type == null || !List.of("image/jpeg", "image/png", "image/webp").contains(type)) {
            throw new InvalidQuizDataException("Unsupported image type: " + type);
        }
        byte[]bytes;
        try{
            bytes= Base64.getDecoder().decode(base64);
        }catch(IllegalArgumentException e){
            throw new InvalidQuizDataException("Invalid image data");
        }
        if (bytes.length>2*1024*1024){
            throw new InvalidQuizDataException("Image must be 2mb or smaller");

        }
        questionImageRepository.save(new QuestionImage(questionId,bytes,type));
    }

    public List<QuizQuestionResponse> getQuestionsForQuiz(Integer quizId) {
        Quiz quiz=quizRepository.findByQuizId(quizId).orElseThrow(()->new QuizNotFoundException("Quiz not found: " + quizId));
        if (quiz.getType()==QuizType.CHALLENGE && hasAttempted(getCurrentUser(),quiz)){
            throw new InvalidQuizDataException("You have already attempted this challenge quiz");
        }
        List<QuizQuestion> links = quizQuestionRepository.findByQuizId(quizId);
        if (links.isEmpty()) {
            throw new QuizNotFoundException("Quiz not found or has no questions: " + quizId);
        }
        return links.stream().map(link -> toQuestionResponse(link.getQuestionRef())).toList();
    }

    public List<QuizQuestionResponse> searchQuestionBank(String search) {
        List<Question> results = (search == null || search.isBlank())
                ? questionRepository.findAll()
                : questionRepository.findByQuestionTextContainingIgnoreCase(search);
        return results.stream().map(this::toQuestionResponse).toList();
    }

    private QuizQuestionResponse toQuestionResponse(Question question) {
        List<QuizOption> options = quizOptionRepository.findByQuestion_Id(question.getId());
        List<QuizQuestionResponse.OptionResponse> optionResponses = options.stream()
                .map(o -> QuizQuestionResponse.OptionResponse.builder()
                        .optionId(o.getOptionId())
                        .optionText(o.getOptionText())
                        .build())
                .toList();

        Integer speciesId = question.getSpeciesID() != null
                ? question.getSpeciesID().getSpeciesId()
                : null;

        return QuizQuestionResponse.builder()
                .questionId(question.getId())
                .questionText(question.getQuestionText())
                .speciesId(speciesId)
                .options(optionResponses)
                .imageUrl(questionImageRepository.existsById(question.getId())? "/api/questions/" + question.getId() + "/image" : null)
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

    @Transactional
    public QuizSubmitResponse submitQuiz(Integer quizId, QuizSubmitRequest request){
        User currentUser=getCurrentUser();
        Quiz quiz=quizRepository.findByQuizId(quizId).orElseThrow(()->
            new QuizNotFoundException("Quiz not found: " + quizId)
        );

        LocalDateTime now=LocalDateTime.now();
        if (now.isBefore(quiz.getOpeningDate()) || now.isAfter(quiz.getClosingDate())){
            throw new InvalidQuizDataException("This quiz is not currently open");
        }

        if (quiz.getType()==QuizType.CHALLENGE && hasAttempted(currentUser,quiz)){
            throw new InvalidQuizDataException("You have already attempted this challenge quiz");

        }
        List<QuizQuestion>link=quizQuestionRepository.findByQuizId(quizId);
        if(link.isEmpty()){
            throw new QuizNotFoundException("Quiz not found or quiz has no questions: " + quizId);

        }

//        Quiz quiz=link.getFirst().getQuiz();
        Map<Integer,Integer>submittedAnswers=request.getAnswers()!=null?request.getAnswers():Map.of();
        int count=0;
        int totalQs=link.size();
        for(QuizQuestion l:link){
            Question question = l.getQuestionRef();
            Integer submittedOption=submittedAnswers.get(question.getId());
            if(submittedOption==null){
                continue;
            }
            List<QuizOption>options=quizOptionRepository.findByQuestion_Id(question.getId());
            boolean isCorrect=options.stream().anyMatch(o->o.getOptionId().equals(submittedOption)&&Boolean.TRUE.equals(o.getIsCorrect()));
            if (isCorrect){
                count++;
            }

        }
        int resultPercent=totalQs>0?(int)Math.round((count*100.0)/totalQs):0;
        QuizAttempt attempt = QuizAttempt.builder().user(currentUser).quizId(quiz.getId()).typeId(quiz.getType().ordinal()).result(resultPercent).submittedAt(now).build();
        attempt=quizAttemptRepository.save(attempt);
        return QuizSubmitResponse.builder().attemptId(attempt.getAttemptId()).totalQuestions(totalQs).correctAnswers(count).resultPercentage(resultPercent).build();
    }

    public boolean hasAttempted(User user,Quiz quiz){
        return quizAttemptRepository.existsByUser_UserIdAndQuizIdAndTypeId(user.getUserId(),quiz.getId(),quiz.getType().ordinal());
    }
    public boolean hasUserAttempted(Integer quizId){
        Quiz quiz=quizRepository.findByQuizId(quizId).orElseThrow(()->new QuizNotFoundException("Quiz not found: " + quizId));
        return hasAttempted(getCurrentUser(),quiz);
    }
}