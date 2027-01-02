package com.example.petReach.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter @Setter
@JsonIgnoreProperties(ignoreUnknown = true)
@Table(name = "visit_report", indexes = {
    @Index(name = "idx_visit_report_slot_id", columnList = "slotId"),
    @Index(name = "idx_visit_report_sitter_id", columnList = "sitterUserId")
})
public class VisitReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long slotId;
    private Long sitterUserId;
    private Long clientId;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(columnDefinition = "TEXT")
    private String highlights;

    private String mood;
    private Boolean ate = true;
    private Boolean drank = true;
    private Boolean pottied = true;
    private Boolean exercised = true;

    @ElementCollection
    private List<String> photoUrls;

    private Boolean sentToOwner = false;
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) createdAt = LocalDateTime.now();
    }
}
