package com.example.petReach.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "sales_lead")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SalesLead {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 100)
    private String name;

    @Column(length = 200)
    private String email;

    @Column(length = 30)
    private String phone;

    @Column(length = 100)
    private String city;

    @Column(length = 50)
    private String state;

    @Column(length = 50)
    private String source;

    @Column(length = 30)
    private String stage;

    @Column(length = 20)
    private String priority;

    @Column(length = 1000)
    private String businessInfo;

    private Integer estimatedPets;

    @Column(length = 50)
    private String currentTool;

    @Column(length = 500)
    private String notes;

    private Long convertedUserId;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime lastContactedAt;
    private LocalDateTime nextFollowUp;

    @OneToMany(mappedBy = "lead", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("createdAt DESC")
    @Builder.Default
    private List<SalesLeadNote> touchpoints = new ArrayList<>();

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) createdAt = LocalDateTime.now();
        if (updatedAt == null) updatedAt = LocalDateTime.now();
        if (stage == null) stage = "NEW";
        if (priority == null) priority = "MEDIUM";
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
