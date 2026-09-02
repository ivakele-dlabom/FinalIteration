package com.finaliteration.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FunFactResponse {
    private int speciesId;
    private String speciesName;
    private String factDescription;
    private String photoURL;
}
