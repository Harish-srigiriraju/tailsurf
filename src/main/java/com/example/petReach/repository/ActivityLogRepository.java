package com.example.petReach.repository;

import com.example.petReach.entity.ActivityLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
    Page<ActivityLog> findAllByOrderByTimestampDesc(Pageable pageable);

    Page<ActivityLog> findByActionOrderByTimestampDesc(String action, Pageable pageable);

    @Query("SELECT COUNT(a) FROM ActivityLog a WHERE a.action = :action AND a.timestamp >= :since")
    long countByActionSince(String action, LocalDateTime since);

    @Query("SELECT a.action, COUNT(a) as cnt FROM ActivityLog a WHERE a.timestamp >= :since GROUP BY a.action ORDER BY cnt DESC")
    List<Object[]> actionBreakdown(LocalDateTime since);

    @Query("SELECT CAST(a.timestamp AS date), COUNT(a) FROM ActivityLog a WHERE a.action = :action AND a.timestamp >= :since GROUP BY CAST(a.timestamp AS date) ORDER BY CAST(a.timestamp AS date)")
    List<Object[]> dailyCountByAction(String action, LocalDateTime since);

    void deleteByUserId(Long userId);
}
