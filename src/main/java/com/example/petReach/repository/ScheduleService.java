package com.example.petReach.repository;

import com.example.petReach.dto.ScheduleSlotWithClientResponseDto;
import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;

import java.time.LocalDateTime;
import java.util.List;

public interface ScheduleService {
    ScheduleSlot createAvailableSlot(Long userId, ScheduleSlotWithClientResponseDto slotDto);
    ScheduleSlot bookSlot(Long slotId, Client clientData);
    ScheduleSlot updateSlot(Long id, ScheduleSlot updatedSlot);
    void deleteSlot(Long id);
    List<ScheduleSlot> getUserSchedule(Long userId);
    List<ScheduleSlotWithClientResponseDto> getUserSlotsByDate(Long userId, LocalDateTime date);
    void generateSlotsFromAvailability(Long userId);
}