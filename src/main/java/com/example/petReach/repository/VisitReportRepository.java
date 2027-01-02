package com.example.petReach.repository;

import com.example.petReach.entity.VisitReport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface VisitReportRepository extends JpaRepository<VisitReport, Long> {
    VisitReport findBySlotId(Long slotId);
    List<VisitReport> findBySitterUserIdOrderByCreatedAtDesc(Long sitterUserId);
    List<VisitReport> findByClientIdOrderByCreatedAtDesc(Long clientId);
}
