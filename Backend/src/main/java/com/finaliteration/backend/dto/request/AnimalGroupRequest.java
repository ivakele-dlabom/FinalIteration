package com.finaliteration.backend.dto.request;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnimalGroupRequest {

    private String anName;
    private String anDescription;
}