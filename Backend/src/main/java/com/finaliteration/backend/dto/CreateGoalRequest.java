package com.finaliteration.backend.dto;

import lombok.Data;

@Data
public class CreateGoalRequest {
    private Integer animalGroupId; // optional — can be null
    private String goalName;
    private String goalDescription;
    private Integer goalNum;
}