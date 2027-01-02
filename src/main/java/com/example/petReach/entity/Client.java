package com.example.petReach.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter @Setter
@JsonIgnoreProperties(ignoreUnknown = true)
@Table(name = "client", indexes = {
    @Index(name = "idx_client_sitter_user_id", columnList = "sitterUserId"),
    @Index(name = "idx_client_email", columnList = "email")
})
public class Client {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long sitterUserId;

    private String name;
    private String email;
    private String contactNumber;
    private String message;
    private String petName;
    private String petType;
    private String address;
    private String serviceLocation;
    private String specialInstruction;

    private String emergencyContactName;
    private String emergencyContactPhone;
    @Column(columnDefinition = "TEXT")
    private String accessNotes;
    @Column(columnDefinition = "TEXT")
    private String internalNotes;
    private Boolean archived = false;
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) createdAt = LocalDateTime.now();
    }
}