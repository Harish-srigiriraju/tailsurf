package com.example.petReach.repository;


import com.example.petReach.entity.ScheduleSlot;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface ScheduleSlotRepository extends JpaRepository<ScheduleSlot, Long> {
    List<ScheduleSlot> findByUserProfileId(Long userProfileId);
    List<ScheduleSlot> findByUserProfileIdAndStartTimeBetween(Long userProfileId, LocalDateTime start, LocalDateTime end);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM ScheduleSlot s WHERE s.id = :id")
    Optional<ScheduleSlot> findByIdWithLock(@Param("id") Long id);

    ScheduleSlot findByCancelToken(String cancelToken);

    List<ScheduleSlot> findByClientIdOrderByStartTimeDesc(Long clientId);

    @Query("SELECT s FROM ScheduleSlot s WHERE s.status = 'APPOINTED' AND s.startTime BETWEEN :start AND :end")
    List<ScheduleSlot> findAppointedBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    void deleteByUserProfileId(Long userProfileId);
}
