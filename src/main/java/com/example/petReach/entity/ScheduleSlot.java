package com.example.petReach.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@Table(name = "schedule_slot", indexes = {
    @Index(name = "idx_slot_user_profile_id", columnList = "userProfileId"),
    @Index(name = "idx_slot_client_id", columnList = "clientId")
})
public class ScheduleSlot {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime startTime;
    private LocalDateTime endTime;

    @Enumerated(EnumType.STRING)
    private SlotStatus status;
    private AdditionalStatus additionalStatus;
    private String timeZone;

    private String serviceType;
    private String pricingType;
    private String note;

    private Long userProfileId;  // <-- Just storing user profile ID

    private Long clientId;        // <-- Just storing client ID

    private String bookingSource; // "customer" or "manual"

    private String cancelToken; // unique token for pet owner to cancel booking

    private Integer maxPets; // capacity limit for boarding/overnight
    private Boolean isRecurring = false; // generated from weekly template
}


