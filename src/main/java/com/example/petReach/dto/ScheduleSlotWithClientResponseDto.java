package com.example.petReach.dto;

import com.example.petReach.entity.AdditionalStatus;
import com.example.petReach.entity.Client;
import com.example.petReach.entity.SlotStatus;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true) // tolerate extra fields from clients
public class ScheduleSlotWithClientResponseDto {
    private Long id;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private SlotStatus status;
    private AdditionalStatus additionalStatus;
    private String timeZone;
    private String serviceType;
    private String pricingType;
    private String note;
    private Long userProfileId;
    private Client client; // full client object here
    private String bookingSource; // "customer" or "manual"
}