package com.example.petReach.repository;

import com.example.petReach.entity.SalesLead;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SalesLeadRepository extends JpaRepository<SalesLead, Long> {
    List<SalesLead> findAllByOrderByUpdatedAtDesc();

    List<SalesLead> findByStageOrderByUpdatedAtDesc(String stage);

    @Query("SELECT s.stage, COUNT(s) FROM SalesLead s GROUP BY s.stage")
    List<Object[]> countByStage();

    @Query("SELECT s.source, COUNT(s) FROM SalesLead s GROUP BY s.source ORDER BY COUNT(s) DESC")
    List<Object[]> countBySource();

    @Query("SELECT COUNT(s) FROM SalesLead s WHERE s.stage = 'CONVERTED'")
    long countConverted();

    @Query("SELECT s FROM SalesLead s WHERE s.nextFollowUp IS NOT NULL AND s.nextFollowUp <= CURRENT_TIMESTAMP AND s.stage NOT IN ('CONVERTED', 'LOST') ORDER BY s.nextFollowUp")
    List<SalesLead> findOverdueFollowUps();
}
