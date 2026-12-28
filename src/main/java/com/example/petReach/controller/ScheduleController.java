package com.example.petReach.controller;

import com.example.petReach.dto.ScheduleSlotWithClientResponseDto;
import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.entity.UserProfile;
import com.example.petReach.repository.ClientRepository;
import com.example.petReach.repository.ScheduleService;
import com.example.petReach.repository.ScheduleSlotRepository;
import com.example.petReach.repository.UserRepository;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/schedule")
public class ScheduleController {

    private final ScheduleService scheduleService;
    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final ScheduleSlotRepository slotRepository;

    public ScheduleController(ScheduleService scheduleService, ClientRepository clientRepository,
                              UserRepository userRepository, ScheduleSlotRepository slotRepository) {
        this.scheduleService = scheduleService;
        this.clientRepository = clientRepository;
        this.userRepository = userRepository;
        this.slotRepository = slotRepository;
    }

    private Long getAuthUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) return null;
        UserProfile user = userRepository.findByEmail(auth.getName());
        return user != null ? user.getId() : null;
    }

    @PostMapping("/{id}")
    public ResponseEntity<?> create(@PathVariable Long id, @RequestBody ScheduleSlotWithClientResponseDto slotDto) {
        Long authId = getAuthUserId();
        if (authId == null || !authId.equals(id)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        }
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

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ScheduleSlot updated) {
        Long authId = getAuthUserId();
        ScheduleSlot existing = slotRepository.findById(id).orElse(null);
        if (existing == null) return ResponseEntity.status(404).build();
        if (authId == null || !authId.equals(existing.getUserProfileId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        try {
            ScheduleSlot updatedSlot = scheduleService.updateSlot(id, updated);
            return ResponseEntity.ok(updatedSlot);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).build();
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        Long authId = getAuthUserId();
        ScheduleSlot existing = slotRepository.findById(id).orElse(null);
        if (existing == null) return ResponseEntity.status(404).build();
        if (authId == null || !authId.equals(existing.getUserProfileId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        try {
            scheduleService.deleteSlot(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.status(400).build();
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserSchedule(@PathVariable Long userId) {
        Long authId = getAuthUserId();
        if (authId == null || !authId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        try {
            return ResponseEntity.ok(scheduleService.getUserSchedule(userId));
        } catch (Exception e) {
            return ResponseEntity.ok(List.of());
        }
    }

    @GetMapping("/user/{userId}/by-date")
    public ResponseEntity<?> getUserSlotsByDate(
            @PathVariable Long userId,
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime date) {
        Long authId = getAuthUserId();
        if (authId == null || !authId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        try {
            return ResponseEntity.ok(scheduleService.getUserSlotsByDate(userId, date));
        } catch (Exception e) {
            return ResponseEntity.ok(List.of());
        }
    }

    @PostMapping("/generate/{userId}")
    public ResponseEntity<String> generateSlots(@PathVariable Long userId) {
        Long authId = getAuthUserId();
        if (authId == null || !authId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN.value()).body("Access denied");
        }
        try {
            scheduleService.generateSlotsFromAvailability(userId);
            return ResponseEntity.ok("Calendar updated");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Couldn't update your calendar. Please try again.");
        }
    }
}
