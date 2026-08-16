package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.Activity;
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
public class ActivityResponse {

    private Integer activityId;
    private String title;
    private String description;
    private String location;
    private LocalDate activityDate;
    private LocalTime activityTime;
    private String visibility;
    private Integer roomId;
    private String chatGroupName;

    public static ActivityResponse from(Activity activity) {
        return ActivityResponse.builder()
                .activityId(activity.getActivityId())
                .title(activity.getTitle())
                .description(activity.getDescription())
                .location(activity.getLocation())
                .activityDate(activity.getActivityDate())
                .activityTime(activity.getActivityTime())
                .visibility(activity.getVisibility())
                .roomId(activity.getChatGroup() != null ? activity.getChatGroup().getRoomId() : null)
                .chatGroupName(activity.getChatGroup() != null ? activity.getChatGroup().getGroupName() : null)
                .build();
    }
}