package com.finaliteration.backend.controller;

import com.finaliteration.backend.repository.QuestionImageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionImageController {
    private final QuestionImageRepository questionImageRepository;

    @GetMapping("/{questionId}/image")
    public ResponseEntity<byte[]>getImage(@PathVariable Integer questionId){
        return questionImageRepository.findById(questionId).map(img->ResponseEntity.ok().contentType(MediaType.parseMediaType(img.getImageType())).body(img.getImageData())).orElse(ResponseEntity.notFound().build());
    }
}
