package com.example.petReach.service;

import com.example.petReach.entity.ActivityLog;
import com.example.petReach.repository.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ActivityTracker {

    private final ActivityLogRepository activityLogRepository;

    @Async
    public void track(String action, Long userId, String userName, String details, String ip) {
        try {
            activityLogRepository.save(ActivityLog.builder()
                    .action(action)
                    .userId(userId)
                    .userName(userName)
                    .details(details)
                    .ip(ip)
                    .build());
        } catch (Exception e) {
            // Don't let tracking failures affect the main flow
        }
    }

    public void track(String action, Long userId, String userName, String details) {
        track(action, userId, userName, details, null);
    }
}
