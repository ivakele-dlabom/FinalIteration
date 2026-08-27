package com.finaliteration.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GroupInviteResponse {
    private Integer notificationId;
    private Integer roomId;
    private String groupName;
    private String senderUsername;
    private LocalDate createdDate;
    private String publicStatus;
}