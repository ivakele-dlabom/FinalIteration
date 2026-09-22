package com.finaliteration.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PublicGroupInfoResponse {
    private Integer roomId;
    private String groupName;
    private String publicStatus;
    private String adminName;
    private String descr;
    private long memberCount;
    private long messagesPerDay;
    private String createdDate;
    private String iconUrl;
}
