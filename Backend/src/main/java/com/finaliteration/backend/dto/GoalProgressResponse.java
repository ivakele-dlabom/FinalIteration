package com.finaliteration.backend.dto;

import com.finaliteration.backend.model.IdentificationGoal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GoalProgressResponse {
    private Integer goalId;
    private String goalName;
    private String goalDescription;
    private Integer current;
    private Integer total;

    public static GoalProgressResponse from(IdentificationGoal goal, int current) {
        return GoalProgressResponse.builder().goalId(goal.getIdentificationId())
                .goalName(goal.getGoalName()).goalDescription(goal.getGoalDescription())
                .current(current).total(goal.getGoalNum()).build();

    }
}
