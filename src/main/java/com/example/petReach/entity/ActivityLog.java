package com.example.petReach.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "activity_log", indexes = {
    @Index(name = "idx_activity_user_id", columnList = "userId"),
    @Index(name = "idx_activity_action", columnList = "action"),
    @Index(name = "idx_activity_timestamp", columnList = "timestamp")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ActivityLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime timestamp;

    @Column(length = 50)
    private String action;

    private Long userId;

    @Column(length = 200)
    private String userName;

    @Column(length = 1000)
    private String details;

    @Column(length = 50)
    private String ip;

    @PrePersist
    protected void onCreate() {
        if (timestamp == null) timestamp = LocalDateTime.now();
    }
}
