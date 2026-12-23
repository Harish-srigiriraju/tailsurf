package com.example.petReach.repository;

import com.example.petReach.entity.ErrorLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ErrorLogRepository extends JpaRepository<ErrorLog, Long> {
    Page<ErrorLog> findAllByOrderByTimestampDesc(Pageable pageable);

    Page<ErrorLog> findByStatusCodeBetweenOrderByTimestampDesc(int min, int max, Pageable pageable);

    @Query("SELECT COUNT(e) FROM ErrorLog e WHERE e.timestamp >= :since")
    long countSince(LocalDateTime since);

    @Query("SELECT COUNT(e) FROM ErrorLog e WHERE e.statusCode >= 500 AND e.timestamp >= :since")
    long count5xxSince(LocalDateTime since);

    @Query("SELECT COUNT(e) FROM ErrorLog e WHERE e.statusCode >= 400 AND e.statusCode < 500 AND e.timestamp >= :since")
    long count4xxSince(LocalDateTime since);

    @Query("SELECT e.path, COUNT(e) as cnt FROM ErrorLog e WHERE e.timestamp >= :since GROUP BY e.path ORDER BY cnt DESC")
    List<Object[]> topErrorPaths(LocalDateTime since);

    void deleteByUserId(Long userId);
}
