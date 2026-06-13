package com.example.petReach.repository;


import com.example.petReach.entity.ScheduleSlot;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ScheduleSlotRepository extends JpaRepository<ScheduleSlot, Long> {
    List<ScheduleSlot> findByUserProfileId(Long userProfileId);
    List<ScheduleSlot> findByUserProfileIdAndStartTimeBetween(Long userProfileId, LocalDateTime start, LocalDateTime end);

}
