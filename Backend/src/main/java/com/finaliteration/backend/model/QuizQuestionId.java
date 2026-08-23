package com.finaliteration.backend.model;

import java.io.Serializable;
import java.util.Objects;

public class QuizQuestionId implements Serializable {
    private Integer quizId;
    private QuizType quizType;
    private Integer question;

    public QuizQuestionId() {}

    public QuizQuestionId(Integer quizId, QuizType quizType, Integer question) {
        this.quizId = quizId;
        this.quizType = quizType;
        this.question = question;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        QuizQuestionId that = (QuizQuestionId) o;
        return Objects.equals(quizId, that.quizId)
                && quizType == that.quizType
                && Objects.equals(question, that.question);
    }

    @Override
    public int hashCode() {
        return Objects.hash(quizId, quizType, question);
    }
}