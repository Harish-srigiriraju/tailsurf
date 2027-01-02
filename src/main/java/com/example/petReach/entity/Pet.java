package com.example.petReach.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Getter @Setter
@JsonIgnoreProperties(ignoreUnknown = true)
@Table(name = "pet", indexes = {
    @Index(name = "idx_pet_client_id", columnList = "clientId"),
    @Index(name = "idx_pet_sitter_user_id", columnList = "sitterUserId")
})
public class Pet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long clientId;
    private Long sitterUserId;

    private String name;
    private String species;
    private String breed;
    private String weight;
    private String gender;
    private LocalDate dateOfBirth;
    private Boolean spayedNeutered;

    private String vetName;
    private String vetPhone;

    @Column(columnDefinition = "TEXT")
    private String medications;
    @Column(columnDefinition = "TEXT")
    private String allergies;
    @Column(columnDefinition = "TEXT")
    private String feedingSchedule;
    @Column(columnDefinition = "TEXT")
    private String specialNotes;

    private Boolean friendlyWithDogs;
    private Boolean friendlyWithCats;
    private Boolean friendlyWithChildren;
    @Column(columnDefinition = "TEXT")
    private String behaviorNotes;

    private String photoUrl;
    private Boolean archived = false;
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) createdAt = LocalDateTime.now();
    }
}
