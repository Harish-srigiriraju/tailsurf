package com.example.petReach.controller;

import com.example.petReach.entity.Client;
import com.example.petReach.entity.ScheduleSlot;
import com.example.petReach.service.ScheduleServiceImpl;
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
    public ScheduleSlot bookSlot(@PathVariable Long slotId, @RequestBody Client client) {
        return scheduleService.bookSlot(slotId, client);
    }

}
