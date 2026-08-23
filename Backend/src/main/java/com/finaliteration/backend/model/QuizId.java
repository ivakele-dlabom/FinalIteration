package com.finaliteration.backend.model;

import java.io.Serializable;
import java.util.Objects;

public class QuizId implements Serializable {
    private Integer id;
    private QuizType type;

    public QuizId() {}

    public QuizId(Integer id, QuizType type) {
        this.id = id;
        this.type = type;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        QuizId quizId = (QuizId) o;
        return Objects.equals(id, quizId.id) && type == quizId.type;
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, type);
    }
}