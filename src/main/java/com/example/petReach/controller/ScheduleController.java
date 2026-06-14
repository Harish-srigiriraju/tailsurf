package com.example.petReach.controller;

import com.example.petReach.dto.ScheduleSlotWithClientResponseDto;
import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.ScheduleService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/schedule")
@CrossOrigin(origins = "*")
public class ScheduleController {

    private final ScheduleService scheduleService;
    private final ClientRepository clientRepository;

    public ScheduleController(ScheduleService scheduleService, ClientRepository clientRepository) {
        this.scheduleService = scheduleService;
        this.clientRepository = clientRepository;
    }

    /** Create a new schedule slot */
    @PostMapping("/{id}")
    public ResponseEntity<ScheduleSlotWithClientResponseDto> create(@PathVariable Long id, @RequestBody ScheduleSlotWithClientResponseDto slotDto) {
        try {
            ScheduleSlot createdSlot = scheduleService.createAvailableSlot(id, slotDto);
            Client client = createdSlot.getClientId() != null ? clientRepository.findById(createdSlot.getClientId()).orElse(null) : null;

            ScheduleSlotWithClientResponseDto responseDto = new ScheduleSlotWithClientResponseDto(
                    createdSlot.getId(),
                    createdSlot.getStartTime(),
                    createdSlot.getEndTime(),
                    createdSlot.getStatus(),
                    createdSlot.getAdditionalStatus(),
                    createdSlot.getTimeZone(),
                    createdSlot.getServiceType(),
                    createdSlot.getPricingType(),
                    createdSlot.getNote(),
                    createdSlot.getUserProfileId(),
                    client,
                    createdSlot.getBookingSource()
            );

            return ResponseEntity.ok(responseDto);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(400).body(null);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(null);
        }
    }

    /** Update an existing schedule slot */
    @PutMapping("/{id}")
    public ResponseEntity<ScheduleSlot> update(@PathVariable Long id, @RequestBody ScheduleSlot updated) {
        try {
            ScheduleSlot updatedSlot = scheduleService.updateSlot(id, updated);
            return ResponseEntity.ok(updatedSlot);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).build();
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    /** Delete a schedule slot */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        try {
            scheduleService.deleteSlot(id);
            return ResponseEntity.noContent().build();  // Successfully deleted
        } catch (Exception e) {
            return ResponseEntity.status(400).build();  // Error while deleting slot
        }
    }

    /** Get the schedule of a user by their ID */
    @GetMapping("/user/{userId}")
    public List<ScheduleSlot> getUserSchedule(@PathVariable Long userId) {
        try {
            return scheduleService.getUserSchedule(userId);
        } catch (Exception e) {
            return null;  // Return null or an empty list, or you could return a specific error response
        }
    }

    //  GET Example /schedule/user/1/by-date?date=2025-04-29T00:00:00
    @GetMapping("/user/{userId}/by-date")
    public List<ScheduleSlotWithClientResponseDto> getUserSlotsByDate(
            @PathVariable Long userId,
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime date) {
        try {
            return scheduleService.getUserSlotsByDate(userId, date);
        } catch (Exception e) {
            return List.of(); // or use ResponseEntity with proper error message
        }
    }

    @PostMapping("/generate/{userId}")
    public ResponseEntity<String> generateSlots(@PathVariable Long userId) {
        try {
            scheduleService.generateSlotsFromAvailability(userId);
            return ResponseEntity.ok("Slots generated for the entire year.");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }
}