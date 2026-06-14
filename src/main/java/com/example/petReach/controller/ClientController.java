package com.example.petReach.controller;

import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.service.ScheduleServiceImpl;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/client")
public class ClientController {

    private final ScheduleServiceImpl scheduleService;

    public ClientController(ScheduleServiceImpl scheduleService) {
        this.scheduleService = scheduleService;
    }

    // Get available slots for unregistered client
    @GetMapping("/slots/{userId}")
    public List<ScheduleSlot> getAvailableSlots(@PathVariable Long userId) {
        return scheduleService.getUserSchedule(userId);
    }

    // Book a slot and create a client
    @PostMapping("/book/{slotId}")
    public ResponseEntity<?> bookSlot(@PathVariable Long slotId, @RequestBody Client client) {
        try {
            ScheduleSlot booked = scheduleService.bookSlot(slotId, client);
            return ResponseEntity.ok(booked);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.status(409).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Booking failed: " + e.getMessage());
        }
    }

}
