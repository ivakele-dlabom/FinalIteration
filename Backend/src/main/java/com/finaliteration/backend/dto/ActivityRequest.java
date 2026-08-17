package com.finaliteration.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ActivityRequest {

    private String title;
    private String description;
    private String location;
    private LocalDate activityDate;
    private LocalTime activityTime;
    private String visibility;
    private Boolean createChatGroup;
}