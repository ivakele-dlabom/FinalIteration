package com.finaliteration.backend.dto;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnimalGroupRequest {

    private String anName;
    private String anDescription;
}