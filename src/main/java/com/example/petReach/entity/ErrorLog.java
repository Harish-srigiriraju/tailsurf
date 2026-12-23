package com.example.petReach.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "error_log", indexes = {
    @Index(name = "idx_error_user_id", columnList = "userId"),
    @Index(name = "idx_error_timestamp", columnList = "timestamp"),
    @Index(name = "idx_error_status_code", columnList = "statusCode")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ErrorLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime timestamp;
    private int statusCode;
    private String method;

    @Column(length = 500)
    private String path;

    @Column(length = 2000)
    private String message;

    @Column(length = 500)
    private String errorType;

    private Long userId;

    @Column(length = 50)
    private String ip;

    @Column(length = 500)
    private String userAgent;

    @PrePersist
    protected void onCreate() {
        if (timestamp == null) timestamp = LocalDateTime.now();
    }
}
