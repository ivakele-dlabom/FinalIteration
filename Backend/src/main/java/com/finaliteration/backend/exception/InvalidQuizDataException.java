package com.finaliteration.backend.exception;

public class InvalidQuizDataException extends RuntimeException {
    public InvalidQuizDataException(String message) {
        super(message);
    }
}
