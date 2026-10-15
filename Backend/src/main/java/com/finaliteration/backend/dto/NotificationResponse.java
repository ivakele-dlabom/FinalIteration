package com.finaliteration.backend.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Builder
public class NotificationResponse {
    private Integer notificationId;
    private String description;
    private String type;
    private LocalDate dateToSend;
    private LocalTime timeToSend;
    private String senderEmail;
}