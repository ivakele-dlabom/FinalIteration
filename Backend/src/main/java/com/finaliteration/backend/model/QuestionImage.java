package com.finaliteration.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="questionimage")
public class QuestionImage {

    @Id
    @Column(name="questionID")
    private Integer questionId;

    @Lob
    @Column(name = "imageData", nullable = false,columnDefinition = "LONGBLOB")
    private byte[] imageData;

    @Column(name = "imageType", nullable = false, length = 50)
    private String imageType;

}
